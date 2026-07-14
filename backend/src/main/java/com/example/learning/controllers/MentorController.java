package com.example.learning.controllers;

import com.example.learning.dto.ChatRequest;
import com.example.learning.dto.ChatResponse;
import com.example.learning.entities.MentorChatLog;
import com.example.learning.entities.User;
import com.example.learning.services.AuthService;
import com.example.learning.services.MentorService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mentor")
public class MentorController {

    private final MentorService mentorService;
    private final AuthService authService;

    public MentorController(MentorService mentorService, AuthService authService) {
        this.mentorService = mentorService;
        this.authService = authService;
    }

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> askMentor(@Valid @RequestBody ChatRequest request) {
        User user = authService.getCurrentUser();
        ChatResponse response = mentorService.askMentor(user, request.getMessage());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/history")
    public ResponseEntity<List<MentorChatLog>> getHistory() {
        User user = authService.getCurrentUser();
        List<MentorChatLog> history = mentorService.getChatHistory(user);
        return ResponseEntity.ok(history);
    }
}
