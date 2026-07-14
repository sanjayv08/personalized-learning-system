package com.example.learning.controllers;

import com.example.learning.entities.QuizQuestion;
import com.example.learning.entities.User;
import com.example.learning.services.AdminService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/students")
    public ResponseEntity<List<User>> getAllStudents() {
        List<User> students = adminService.getAllStudents();
        return ResponseEntity.ok(students);
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getSystemStats() {
        Map<String, Object> stats = adminService.getSystemStats();
        return ResponseEntity.ok(stats);
    }

    @PostMapping("/questions")
    public ResponseEntity<QuizQuestion> addQuizQuestion(@Valid @RequestBody QuizQuestion question) {
        QuizQuestion savedQuestion = adminService.addQuizQuestion(question);
        return new ResponseEntity<>(savedQuestion, HttpStatus.CREATED);
    }
}
