package com.example.learning.controllers;

import com.example.learning.dto.QuizSubmitRequest;
import com.example.learning.dto.QuizSubmitResponse;
import com.example.learning.entities.QuizQuestion;
import com.example.learning.entities.User;
import com.example.learning.services.AuthService;
import com.example.learning.services.QuizService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quiz")
public class QuizController {

    private final QuizService quizService;
    private final AuthService authService;

    public QuizController(QuizService quizService, AuthService authService) {
        this.quizService = quizService;
        this.authService = authService;
    }

    @GetMapping("/{domain}")
    public ResponseEntity<List<QuizQuestion>> getQuestions(@PathVariable String domain) {
        List<QuizQuestion> questions = quizService.getQuestionsForDomain(domain);
        return ResponseEntity.ok(questions);
    }

    @PostMapping("/submit")
    public ResponseEntity<QuizSubmitResponse> submitQuiz(@Valid @RequestBody QuizSubmitRequest request) {
        User user = authService.getCurrentUser();
        QuizSubmitResponse response = quizService.evaluateQuiz(user, request);
        return ResponseEntity.ok(response);
    }
}
