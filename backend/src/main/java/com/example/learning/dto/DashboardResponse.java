package com.example.learning.dto;

import com.example.learning.entities.Achievement;
import com.example.learning.entities.LearningPath;
import java.util.List;
import java.util.Map;

public class DashboardResponse {
    private String name;
    private String email;
    private String role;
    private String careerGoal;
    private String currentLevel;
    private int totalXp;
    private int streakCount;
    private int placementReadiness;
    private List<Achievement> achievements;
    private Map<String, Integer> skillRadar;
    private LearningPath activeRoadmap;

    public DashboardResponse() {
    }

    public DashboardResponse(String name, String email, String role, String careerGoal, String currentLevel, int totalXp, int streakCount, int placementReadiness, List<Achievement> achievements, Map<String, Integer> skillRadar, LearningPath activeRoadmap) {
        this.name = name;
        this.email = email;
        this.role = role;
        this.careerGoal = careerGoal;
        this.currentLevel = currentLevel;
        this.totalXp = totalXp;
        this.streakCount = streakCount;
        this.placementReadiness = placementReadiness;
        this.achievements = achievements;
        this.skillRadar = skillRadar;
        this.activeRoadmap = activeRoadmap;
    }

    // Getters and Setters
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getCareerGoal() {
        return careerGoal;
    }

    public void setCareerGoal(String careerGoal) {
        this.careerGoal = careerGoal;
    }

    public String getCurrentLevel() {
        return currentLevel;
    }

    public void setCurrentLevel(String currentLevel) {
        this.currentLevel = currentLevel;
    }

    public int getTotalXp() {
        return totalXp;
    }

    public void setTotalXp(int totalXp) {
        this.totalXp = totalXp;
    }

    public int getStreakCount() {
        return streakCount;
    }

    public void setStreakCount(int streakCount) {
        this.streakCount = streakCount;
    }

    public int getPlacementReadiness() {
        return placementReadiness;
    }

    public void setPlacementReadiness(int placementReadiness) {
        this.placementReadiness = placementReadiness;
    }

    public List<Achievement> getAchievements() {
        return achievements;
    }

    public void setAchievements(List<Achievement> achievements) {
        this.achievements = achievements;
    }

    public Map<String, Integer> getSkillRadar() {
        return skillRadar;
    }

    public void setSkillRadar(Map<String, Integer> skillRadar) {
        this.skillRadar = skillRadar;
    }

    public LearningPath getActiveRoadmap() {
        return activeRoadmap;
    }

    public void setActiveRoadmap(LearningPath activeRoadmap) {
        this.activeRoadmap = activeRoadmap;
    }
}
