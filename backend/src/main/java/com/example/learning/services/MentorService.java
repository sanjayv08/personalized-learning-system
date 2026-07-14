package com.example.learning.services;

import com.example.learning.dto.ChatResponse;
import com.example.learning.entities.*;
import com.example.learning.exceptions.CustomExceptions;
import com.example.learning.repositories.LearningPathRepository;
import com.example.learning.repositories.MentorChatLogRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MentorService {

    private final MentorChatLogRepository mentorChatLogRepository;
    private final LearningPathRepository learningPathRepository;
    private final GeminiService geminiService;

    public MentorService(MentorChatLogRepository mentorChatLogRepository,
                         LearningPathRepository learningPathRepository,
                         GeminiService geminiService) {
        this.mentorChatLogRepository = mentorChatLogRepository;
        this.learningPathRepository = learningPathRepository;
        this.geminiService = geminiService;
    }

    public List<MentorChatLog> getChatHistory(User user) {
        return mentorChatLogRepository.findByUserIdOrderByTimestampAsc(user.getId());
    }

    @Transactional
    public ChatResponse askMentor(User user, String userMessage) {
        // 1. Fetch context (career goal, roadmap details, current stage)
        String careerGoal = user.getCareerGoal() != null ? user.getCareerGoal() : "General Software Engineering";
        
        List<LearningPath> paths = learningPathRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
        String roadmapContext = "";
        String currentStage = "Fundamental Setup";

        if (!paths.isEmpty()) {
            LearningPath activePath = paths.get(0);
            List<LearningModule> modules = activePath.getModules();
            if (modules != null && !modules.isEmpty()) {
                String moduleTitles = modules.stream()
                        .map(m -> "- " + m.getTitle() + " (" + m.getStatus() + ")")
                        .collect(Collectors.joining("\n"));
                
                roadmapContext = "Here is their active roadmap:\n" + moduleTitles;
                
                // Find first incomplete module as current stage
                for (LearningModule m : modules) {
                    if (!m.getStatus().equals("COMPLETED")) {
                        currentStage = m.getTitle();
                        break;
                    }
                }
            }
        }

        // 2. Formulate context-aware system prompt
        String systemPrompt = "You are an encouraging, expert AI Mentor named 'Nexus' for a student named " + user.getName() + ".\n" +
                "Their career goal is: " + careerGoal + ".\n" +
                "Their current roadmap focus is: " + currentStage + ".\n" +
                roadmapContext + "\n\n" +
                "The student has asked this question: \"" + userMessage + "\"\n\n" +
                "Please provide a helpful, concise, and technically accurate response. Focus on giving real-world code blocks or structured explanations if asked, keeping your answers under 3-4 paragraphs. Speak directly to " + user.getName() + ".";

        // 3. Call AI service
        String aiResponse = geminiService.generateContent(systemPrompt);

        // 4. Save to chat log
        MentorChatLog log = new MentorChatLog(user, userMessage, aiResponse);
        mentorChatLogRepository.save(log);

        return new ChatResponse(aiResponse);
    }
}
