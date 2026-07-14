package com.example.learning.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
@Table(name = "learning_modules")
public class LearningModule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "path_id", nullable = false)
    @JsonIgnore
    private LearningPath learningPath;

    @Column(nullable = false)
    private String title;

    @Column(name = "resource_link")
    private String resourceLink;

    @Column(nullable = false)
    private String difficulty; // BEGINNER, INTERMEDIATE, ADVANCED

    @Column(nullable = false)
    private String status = "LOCKED"; // LOCKED, UNLOCKED, COMPLETED

    @Column(name = "xp_value", nullable = false)
    private int xpValue = 100;

    @Column(name = "order_index")
    private int orderIndex;

    public LearningModule() {
    }

    public LearningModule(LearningPath learningPath, String title, String resourceLink, String difficulty, String status, int xpValue, int orderIndex) {
        this.learningPath = learningPath;
        this.title = title;
        this.resourceLink = resourceLink;
        this.difficulty = difficulty;
        this.status = status;
        this.xpValue = xpValue;
        this.orderIndex = orderIndex;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LearningPath getLearningPath() {
        return learningPath;
    }

    public void setLearningPath(LearningPath learningPath) {
        this.learningPath = learningPath;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getResourceLink() {
        return resourceLink;
    }

    public void setResourceLink(String resourceLink) {
        this.resourceLink = resourceLink;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public int getXpValue() {
        return xpValue;
    }

    public void setXpValue(int xpValue) {
        this.xpValue = xpValue;
    }

    public int getOrderIndex() {
        return orderIndex;
    }

    public void setOrderIndex(int orderIndex) {
        this.orderIndex = orderIndex;
    }
}
