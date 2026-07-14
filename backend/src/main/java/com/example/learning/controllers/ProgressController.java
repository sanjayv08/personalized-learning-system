package com.example.learning.controllers;

import com.example.learning.dto.DashboardResponse;
import com.example.learning.entities.Achievement;
import com.example.learning.entities.LearningPath;
import com.example.learning.entities.ProgressLog;
import com.example.learning.entities.User;
import com.example.learning.repositories.AchievementRepository;
import com.example.learning.services.AuthService;
import com.example.learning.services.ProgressService;
import com.example.learning.services.RoadmapService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/progress")
public class ProgressController {

    private final ProgressService progressService;
    private final AuthService authService;
    private final RoadmapService roadmapService;
    private final AchievementRepository achievementRepository;

    public ProgressController(ProgressService progressService,
                              AuthService authService,
                              RoadmapService roadmapService,
                              AchievementRepository achievementRepository) {
        this.progressService = progressService;
        this.authService = authService;
        this.roadmapService = roadmapService;
        this.achievementRepository = achievementRepository;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponse> getDashboardData() {
        User user = authService.getCurrentUser();
        
        int readiness = progressService.calculatePlacementReadiness(user);
        Map<String, Integer> radar = progressService.getSkillRadarData(user);
        List<Achievement> achievements = achievementRepository.findByUserIdOrderByEarnedAtDesc(user.getId());
        LearningPath activeRoadmap = roadmapService.getActiveRoadmap(user);

        DashboardResponse response = new DashboardResponse(
                user.getName(),
                user.getEmail(),
                user.getRole().name(),
                user.getCareerGoal(),
                user.getCurrentLevel(),
                user.getTotalXp(),
                user.getStreakCount(),
                readiness,
                achievements,
                radar,
                activeRoadmap
        );

        return ResponseEntity.ok(response);
    }

    @GetMapping("/analytics")
    public ResponseEntity<List<ProgressLog>> getAnalytics() {
        User user = authService.getCurrentUser();
        List<ProgressLog> logs = progressService.getProgressLogs(user);
        return ResponseEntity.ok(logs);
    }
}
