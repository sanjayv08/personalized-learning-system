package com.example.learning.services;

import com.example.learning.entities.*;
import com.example.learning.exceptions.CustomExceptions;
import com.example.learning.repositories.*;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class RoadmapService {

    private final LearningPathRepository learningPathRepository;
    private final LearningModuleRepository learningModuleRepository;
    private final UserRepository userRepository;
    private final ProgressLogRepository progressLogRepository;
    private final AchievementRepository achievementRepository;
    private final GeminiService geminiService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public RoadmapService(LearningPathRepository learningPathRepository,
                          LearningModuleRepository learningModuleRepository,
                          UserRepository userRepository,
                          ProgressLogRepository progressLogRepository,
                          AchievementRepository achievementRepository,
                          GeminiService geminiService) {
        this.learningPathRepository = learningPathRepository;
        this.learningModuleRepository = learningModuleRepository;
        this.userRepository = userRepository;
        this.progressLogRepository = progressLogRepository;
        this.achievementRepository = achievementRepository;
        this.geminiService = geminiService;
    }

    public LearningPath getActiveRoadmap(User user) {
        return learningPathRepository.findByUserIdAndStatus(user.getId(), "ACTIVE")
                .orElse(null);
    }

    @Transactional
    public LearningPath generateRoadmap(User user, String careerGoal) {
        // Archive existing active roadmaps
        Optional<LearningPath> currentActive = learningPathRepository.findByUserIdAndStatus(user.getId(), "ACTIVE");
        currentActive.ifPresent(path -> {
            path.setStatus("ARCHIVED");
            learningPathRepository.save(path);
        });

        // 1. Prepare prompt for Gemini
        String prompt = "You are a senior tech career coach. Create a personalized learning roadmap in JSON format for a student whose career goal is: '" + careerGoal + "'.\n" +
                "The output MUST be a valid JSON object matching exactly this structure:\n" +
                "{\n" +
                "  \"careerGoal\": \"The target job title\",\n" +
                "  \"modules\": [\n" +
                "    {\n" +
                "      \"title\": \"Module Title (e.g. HTML5 basics, Binary Trees, Supervised Learning)\",\n" +
                "      \"resourceLink\": \"A valid educational documentation URL or course link\",\n" +
                "      \"difficulty\": \"BEGINNER or INTERMEDIATE or ADVANCED\",\n" +
                "      \"xpValue\": 100\n" +
                "    }\n" +
                "  ]\n" +
                "}\n" +
                "Provide exactly 5 logical, sequential modules starting from fundamental to advanced. Respond ONLY with the JSON block. Do not include markdown code wrappers (like ```json).";

        String responseJson = geminiService.generateContent(prompt);
        
        // Clean response if LLM wrapped it in markdown
        if (responseJson.startsWith("```")) {
            responseJson = responseJson.replaceAll("^```json\\s*", "").replaceAll("```$", "").trim();
        }

        try {
            JsonNode root = objectMapper.readTree(responseJson);
            String goal = root.path("careerGoal").asText(careerGoal);

            LearningPath path = new LearningPath(user, responseJson, "ACTIVE");
            LearningPath savedPath = learningPathRepository.save(path);

            JsonNode modulesNode = root.path("modules");
            List<LearningModule> modulesList = new ArrayList<>();
            int index = 0;
            
            if (modulesNode.isArray()) {
                for (JsonNode mNode : modulesNode) {
                    String title = mNode.path("title").asText("Module " + (index + 1));
                    String link = mNode.path("resourceLink").asText("https://w3schools.com");
                    String diff = mNode.path("difficulty").asText("BEGINNER");
                    int xp = mNode.path("xpValue").asInt(100);

                    // First module is UNLOCKED by default, others are LOCKED
                    String initialStatus = (index == 0) ? "UNLOCKED" : "LOCKED";

                    LearningModule module = new LearningModule(
                            savedPath, title, link, diff, initialStatus, xp, index
                    );
                    modulesList.add(learningModuleRepository.save(module));
                    index++;
                }
            }

            savedPath.setModules(modulesList);
            
            // Update User's career goal
            user.setCareerGoal(goal);
            userRepository.save(user);

            return savedPath;

        } catch (Exception e) {
            throw new CustomExceptions.BadRequestException("Failed to generate or parse roadmap: " + e.getMessage());
        }
    }

    @Transactional
    public LearningModule completeModule(User user, Long moduleId) {
        LearningModule module = learningModuleRepository.findById(moduleId)
                .orElseThrow(() -> new CustomExceptions.ResourceNotFoundException("Learning module not found"));

        if (!module.getLearningPath().getUser().getId().equals(user.getId())) {
            throw new CustomExceptions.BadRequestException("Unauthorized access to this module");
        }

        if (module.getStatus().equals("COMPLETED")) {
            return module;
        }

        // 1. Mark current module as completed
        module.setStatus("COMPLETED");
        LearningModule completedModule = learningModuleRepository.save(module);

        // 2. Award XP and log progress
        int xpEarned = module.getXpValue();
        user.setTotalXp(user.getTotalXp() + xpEarned);
        
        // Check Level Up: Beginner -> Intermediate (1000+), Advanced (2000+), Expert (3000+)
        String oldLevel = user.getCurrentLevel();
        String newLevel = "BEGINNER";
        if (user.getTotalXp() >= 3000) {
            newLevel = "EXPERT";
        } else if (user.getTotalXp() >= 2000) {
            newLevel = "ADVANCED";
        } else if (user.getTotalXp() >= 1000) {
            newLevel = "INTERMEDIATE";
        }
        user.setCurrentLevel(newLevel);
        
        // Daily login/activity streak tracking
        LocalDate today = LocalDate.now();
        if (user.getLastActiveDate() == null) {
            user.setStreakCount(1);
        } else if (user.getLastActiveDate().equals(today.minusDays(1))) {
            user.setStreakCount(user.getStreakCount() + 1);
        } else if (!user.getLastActiveDate().equals(today)) {
            user.setStreakCount(1); // Streak reset or initial
        }
        user.setLastActiveDate(today);

        userRepository.save(user);

        // Log progress record
        progressLogRepository.save(new ProgressLog(user, xpEarned, "Completed module: " + module.getTitle()));

        // 3. Unlock the next module in sequence
        List<LearningModule> modules = learningModuleRepository.findByLearningPathIdOrderByOrderIndexAsc(module.getLearningPath().getId());
        int currentOrder = module.getOrderIndex();
        
        if (currentOrder + 1 < modules.size()) {
            LearningModule nextModule = modules.get(currentOrder + 1);
            if (nextModule.getStatus().equals("LOCKED")) {
                nextModule.setStatus("UNLOCKED");
                learningModuleRepository.save(nextModule);
            }
        } else {
            // Last module completed -> Mark learning path as completed
            LearningPath path = module.getLearningPath();
            path.setStatus("COMPLETED");
            learningPathRepository.save(path);

            // Award "Roadmap Complete" Badge
            awardBadge(user, "Roadmap Complete", "Successfully finished all modules in the active learning path!");
        }

        // Award badge achievements
        if (!achievementRepository.existsByUserIdAndBadgeName(user.getId(), "First Step")) {
            awardBadge(user, "First Step", "Completed the first roadmap module!");
        }
        
        if (user.getStreakCount() >= 7 && !achievementRepository.existsByUserIdAndBadgeName(user.getId(), "7-Day Streak")) {
            awardBadge(user, "7-Day Streak", "Kept a learning streak active for 7 consecutive days!");
        }

        return completedModule;
    }

    private void awardBadge(User user, String badgeName, String description) {
        Achievement achievement = new Achievement(user, badgeName, description);
        achievementRepository.save(achievement);
    }
}
