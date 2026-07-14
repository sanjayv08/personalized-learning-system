package com.example.learning.controllers;

import com.example.learning.dto.OnboardingRequest;
import com.example.learning.entities.LearningModule;
import com.example.learning.entities.LearningPath;
import com.example.learning.entities.User;
import com.example.learning.services.AuthService;
import com.example.learning.services.RoadmapService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/roadmap")
public class RoadmapController {

    private final RoadmapService roadmapService;
    private final AuthService authService;

    public RoadmapController(RoadmapService roadmapService, AuthService authService) {
        this.roadmapService = roadmapService;
        this.authService = authService;
    }

    @GetMapping
    public ResponseEntity<LearningPath> getActiveRoadmap() {
        User user = authService.getCurrentUser();
        LearningPath path = roadmapService.getActiveRoadmap(user);
        return ResponseEntity.ok(path);
    }

    @PostMapping("/generate")
    public ResponseEntity<LearningPath> generateRoadmap(@Valid @RequestBody OnboardingRequest request) {
        User user = authService.getCurrentUser();
        LearningPath path = roadmapService.generateRoadmap(user, request.getCareerGoal());
        return ResponseEntity.ok(path);
    }

    @PostMapping("/modules/{id}/complete")
    public ResponseEntity<LearningModule> completeModule(@PathVariable Long id) {
        User user = authService.getCurrentUser();
        LearningModule module = roadmapService.completeModule(user, id);
        return ResponseEntity.ok(module);
    }
}
