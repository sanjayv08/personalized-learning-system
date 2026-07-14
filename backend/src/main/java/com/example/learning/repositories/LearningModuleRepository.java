package com.example.learning.repositories;

import com.example.learning.entities.LearningModule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LearningModuleRepository extends JpaRepository<LearningModule, Long> {
    List<LearningModule> findByLearningPathIdOrderByOrderIndexAsc(Long pathId);
}
