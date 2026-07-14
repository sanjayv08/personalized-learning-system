package com.example.learning.repositories;

import com.example.learning.entities.MentorChatLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MentorChatLogRepository extends JpaRepository<MentorChatLog, Long> {
    List<MentorChatLog> findByUserIdOrderByTimestampAsc(Long userId);
}
