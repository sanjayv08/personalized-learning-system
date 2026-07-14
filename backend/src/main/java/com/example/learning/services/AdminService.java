package com.example.learning.services;

import com.example.learning.entities.*;
import com.example.learning.repositories.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final LearningPathRepository learningPathRepository;
    private final QuizAttemptRepository quizAttemptRepository;
    private final QuizQuestionRepository quizQuestionRepository;
    private final ProgressService progressService;

    public AdminService(UserRepository userRepository,
                        LearningPathRepository learningPathRepository,
                        QuizAttemptRepository quizAttemptRepository,
                        QuizQuestionRepository quizQuestionRepository,
                        ProgressService progressService) {
        this.userRepository = userRepository;
        this.learningPathRepository = learningPathRepository;
        this.quizAttemptRepository = quizAttemptRepository;
        this.quizQuestionRepository = quizQuestionRepository;
        this.progressService = progressService;
    }

    public List<User> getAllStudents() {
        return userRepository.findAll().stream()
                .filter(u -> u.getRole() == Role.STUDENT)
                .toList();
    }

    public Map<String, Object> getSystemStats() {
        List<User> students = getAllStudents();
        long totalPaths = learningPathRepository.count();
        long totalQuizzes = quizAttemptRepository.count();

        double avgReadiness = 0;
        if (!students.isEmpty()) {
            avgReadiness = students.stream()
                    .mapToInt(progressService::calculatePlacementReadiness)
                    .average()
                    .orElse(0.0);
        }

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalStudents", students.size());
        stats.put("totalPathsGenerated", totalPaths);
        stats.put("totalAssessmentsTaken", totalQuizzes);
        stats.put("averagePlacementReadiness", Math.round(avgReadiness));

        return stats;
    }

    @Transactional
    public QuizQuestion addQuizQuestion(QuizQuestion question) {
        return quizQuestionRepository.save(question);
    }
}
