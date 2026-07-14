package com.example.learning.dto;

public class QuizSubmitResponse {
    private int score;
    private int correctCount;
    private int totalCount;
    private int xpEarned;
    private int streakCount;
    private boolean levelUp;
    private String newLevel;
    private String unlockedBadge; // Null if no badge unlocked

    public QuizSubmitResponse() {
    }

    public QuizSubmitResponse(int score, int correctCount, int totalCount, int xpEarned, int streakCount, boolean levelUp, String newLevel, String unlockedBadge) {
        this.score = score;
        this.correctCount = correctCount;
        this.totalCount = totalCount;
        this.xpEarned = xpEarned;
        this.streakCount = streakCount;
        this.levelUp = levelUp;
        this.newLevel = newLevel;
        this.unlockedBadge = unlockedBadge;
    }

    // Getters and Setters
    public int getScore() {
        return score;
    }

    public void setScore(int score) {
        this.score = score;
    }

    public int getCorrectCount() {
        return correctCount;
    }

    public void setCorrectCount(int correctCount) {
        this.correctCount = correctCount;
    }

    public int getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(int totalCount) {
        this.totalCount = totalCount;
    }

    public int getXpEarned() {
        return xpEarned;
    }

    public void setXpEarned(int xpEarned) {
        this.xpEarned = xpEarned;
    }

    public int getStreakCount() {
        return streakCount;
    }

    public void setStreakCount(int streakCount) {
        this.streakCount = streakCount;
    }

    public boolean isLevelUp() {
        return levelUp;
    }

    public void setLevelUp(boolean levelUp) {
        this.levelUp = levelUp;
    }

    public String getNewLevel() {
        return newLevel;
    }

    public void setNewLevel(String newLevel) {
        this.newLevel = newLevel;
    }

    public String getUnlockedBadge() {
        return unlockedBadge;
    }

    public void setUnlockedBadge(String unlockedBadge) {
        this.unlockedBadge = unlockedBadge;
    }
}
