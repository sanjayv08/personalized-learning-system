package com.example.learning.services;

import com.example.learning.entities.*;
import com.example.learning.repositories.*;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class ProgressService {

    private final QuizAttemptRepository quizAttemptRepository;
    private final LearningPathRepository learningPathRepository;
    private final ProgressLogRepository progressLogRepository;

    public ProgressService(QuizAttemptRepository quizAttemptRepository,
                           LearningPathRepository learningPathRepository,
                           ProgressLogRepository progressLogRepository) {
        this.quizAttemptRepository = quizAttemptRepository;
        this.learningPathRepository = learningPathRepository;
        this.progressLogRepository = progressLogRepository;
    }

    public List<ProgressLog> getProgressLogs(User user) {
        return progressLogRepository.findByUserIdOrderByDateAsc(user.getId());
    }

    public int calculatePlacementReadiness(User user) {
        // Algorithm:
        // 1. Roadmap completion: 40% (completed modules / total modules in active path)
        // 2. Quiz performance: 40% (average score across all quiz attempts)
        // 3. XP level consistency: 20% (capped at 2000 XP)

        double roadmapScore = 0;
        Optional<LearningPath> activePathOpt = learningPathRepository.findByUserIdAndStatus(user.getId(), "ACTIVE");
        if (activePathOpt.isPresent()) {
            List<LearningModule> modules = activePathOpt.get().getModules();
            if (modules != null && !modules.isEmpty()) {
                long completed = modules.stream().filter(m -> m.getStatus().equals("COMPLETED")).count();
                roadmapScore = ((double) completed / modules.size()) * 40;
            }
        }

        double quizScore = 0;
        List<QuizAttempt> attempts = quizAttemptRepository.findByUserIdOrderByAttemptedAtDesc(user.getId());
        if (attempts != null && !attempts.isEmpty()) {
            double avg = attempts.stream().mapToInt(QuizAttempt::getScore).average().orElse(0.0);
            quizScore = (avg / 100.0) * 40;
        }

        double xpScore = Math.min(((double) user.getTotalXp() / 2000.0) * 20, 20.0);

        return (int) Math.round(roadmapScore + quizScore + xpScore);
    }

    public Map<String, Integer> getSkillRadarData(User user) {
        // Find maximum score for each domain attempted by the user
        List<QuizAttempt> attempts = quizAttemptRepository.findByUserIdOrderByAttemptedAtDesc(user.getId());
        Map<String, Integer> radarData = new HashMap<>();

        // Initialize core domains to 0 so chart always rendering
        radarData.put("DSA", 0);
        radarData.put("Web Dev", 0);
        radarData.put("AI/ML", 0);
        radarData.put("Databases", 0);
        radarData.put("System Design", 0);

        if (attempts != null) {
            for (QuizAttempt attempt : attempts) {
                String domain = attempt.getDomain();
                int score = attempt.getScore();
                if (radarData.containsKey(domain)) {
                    radarData.put(domain, Math.max(radarData.get(domain), score));
                } else {
                    radarData.put(domain, score);
                }
            }
        }

        return radarData;
    }
}
