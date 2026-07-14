package com.example.learning.services;

import com.example.learning.dto.QuizSubmitRequest;
import com.example.learning.dto.QuizSubmitResponse;
import com.example.learning.entities.*;
import com.example.learning.exceptions.CustomExceptions;
import com.example.learning.repositories.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class QuizService {

    private final QuizQuestionRepository quizQuestionRepository;
    private final QuizAttemptRepository quizAttemptRepository;
    private final UserRepository userRepository;
    private final ProgressLogRepository progressLogRepository;
    private final AchievementRepository achievementRepository;

    public QuizService(QuizQuestionRepository quizQuestionRepository,
                       QuizAttemptRepository quizAttemptRepository,
                       UserRepository userRepository,
                       ProgressLogRepository progressLogRepository,
                       AchievementRepository achievementRepository) {
        this.quizQuestionRepository = quizQuestionRepository;
        this.quizAttemptRepository = quizAttemptRepository;
        this.userRepository = userRepository;
        this.progressLogRepository = progressLogRepository;
        this.achievementRepository = achievementRepository;
    }

    public List<QuizQuestion> getQuestionsForDomain(String domain) {
        List<QuizQuestion> questions = quizQuestionRepository.findByDomain(domain);
        if (questions.isEmpty()) {
            throw new CustomExceptions.ResourceNotFoundException("No quiz questions found for domain: " + domain);
        }
        return questions;
    }

    @Transactional
    public QuizSubmitResponse evaluateQuiz(User user, QuizSubmitRequest request) {
        List<QuizSubmitRequest.Answer> submittedAnswers = request.getAnswers();
        if (submittedAnswers == null || submittedAnswers.isEmpty()) {
            throw new CustomExceptions.BadRequestException("Submitted answers cannot be empty");
        }

        int correctCount = 0;
        int totalCount = submittedAnswers.size();

        for (QuizSubmitRequest.Answer ans : submittedAnswers) {
            QuizQuestion question = quizQuestionRepository.findById(ans.getQuestionId())
                    .orElseThrow(() -> new CustomExceptions.ResourceNotFoundException("Question not found with ID: " + ans.getQuestionId()));
            
            if (question.getCorrectAnswer().trim().equalsIgnoreCase(ans.getSelectedAnswer().trim())) {
                correctCount++;
            }
        }

        int score = (int) Math.round(((double) correctCount / totalCount) * 100);

        // 1. Log attempt
        QuizAttempt attempt = new QuizAttempt(user, request.getDomain(), score);
        quizAttemptRepository.save(attempt);

        // 2. Gamified rewards (XP & Level checks)
        int xpEarned = 50; // base participation XP
        if (score >= 60) {
            xpEarned += 100; // pass bonus
            xpEarned += (score - 60) * 2; // high score bonus (up to +80 XP)
        }

        user.setTotalXp(user.getTotalXp() + xpEarned);

        // Streak check
        LocalDate today = LocalDate.now();
        if (user.getLastActiveDate() == null) {
            user.setStreakCount(1);
        } else if (user.getLastActiveDate().equals(today.minusDays(1))) {
            user.setStreakCount(user.getStreakCount() + 1);
        } else if (!user.getLastActiveDate().equals(today)) {
            user.setStreakCount(1);
        }
        user.setLastActiveDate(today);

        // Level Up check
        String oldLevel = user.getCurrentLevel();
        String newLevel = "BEGINNER";
        if (user.getTotalXp() >= 3000) {
            newLevel = "EXPERT";
        } else if (user.getTotalXp() >= 2000) {
            newLevel = "ADVANCED";
        } else if (user.getTotalXp() >= 1000) {
            newLevel = "INTERMEDIATE";
        }
        boolean levelUp = !newLevel.equals(oldLevel);
        user.setCurrentLevel(newLevel);

        userRepository.save(user);

        // Log progress record
        progressLogRepository.save(new ProgressLog(user, xpEarned, "Completed " + request.getDomain() + " Assessment (Score: " + score + "%)"));

        // 3. Badge checking
        String unlockedBadge = null;

        // "First Quiz" Badge
        if (!achievementRepository.existsByUserIdAndBadgeName(user.getId(), "First Steps")) {
            awardBadge(user, "First Steps", "Completed your first skills assessment!");
            unlockedBadge = "First Steps";
        }

        // "Quiz Master" Badge (100% Score)
        if (score == 100 && !achievementRepository.existsByUserIdAndBadgeName(user.getId(), "Quiz Master")) {
            awardBadge(user, "Quiz Master", "Scored a perfect 100% on a skills assessment!");
            unlockedBadge = "Quiz Master";
        }

        return new QuizSubmitResponse(
                score, correctCount, totalCount, xpEarned, user.getStreakCount(), levelUp, newLevel, unlockedBadge
        );
    }

    private void awardBadge(User user, String badgeName, String description) {
        Achievement achievement = new Achievement(user, badgeName, description);
        achievementRepository.save(achievement);
    }
}
