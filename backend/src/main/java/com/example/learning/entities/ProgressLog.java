package com.example.learning.entities;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "progress_logs")
public class ProgressLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "xp_earned", nullable = false)
    private int xpEarned;

    @Column(nullable = false)
    private String activity; // Description e.g., "Passed DSA Quiz", "Completed Module 1"

    @Column(nullable = false)
    private LocalDate date = LocalDate.now();

    public ProgressLog() {
    }

    public ProgressLog(User user, int xpEarned, String activity) {
        this.user = user;
        this.xpEarned = xpEarned;
        this.activity = activity;
        this.date = LocalDate.now();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public int getXpEarned() {
        return xpEarned;
    }

    public void setXpEarned(int xpEarned) {
        this.xpEarned = xpEarned;
    }

    public String getActivity() {
        return activity;
    }

    public void setActivity(String activity) {
        this.activity = activity;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }
}
