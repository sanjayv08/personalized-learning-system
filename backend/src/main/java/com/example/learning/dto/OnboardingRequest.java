package com.example.learning.dto;

import jakarta.validation.constraints.NotBlank;

public class OnboardingRequest {

    @NotBlank(message = "Career goal is required")
    private String careerGoal;

    public OnboardingRequest() {
    }

    public String getCareerGoal() {
        return careerGoal;
    }

    public void setCareerGoal(String careerGoal) {
        this.careerGoal = careerGoal;
    }
}
