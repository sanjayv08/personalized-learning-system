package com.example.learning.repositories;

import com.example.learning.entities.SkillAssessment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SkillAssessmentRepository extends JpaRepository<SkillAssessment, Long> {
    List<SkillAssessment> findByUserId(Long userId);
    List<SkillAssessment> findByUserIdOrderByTakenAtDesc(Long userId);
}
