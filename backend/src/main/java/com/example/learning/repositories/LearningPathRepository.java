package com.example.learning.repositories;

import com.example.learning.entities.LearningPath;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LearningPathRepository extends JpaRepository<LearningPath, Long> {
    Optional<LearningPath> findByUserIdAndStatus(Long userId, String status);
    List<LearningPath> findByUserIdOrderByCreatedAtDesc(Long userId);
}
