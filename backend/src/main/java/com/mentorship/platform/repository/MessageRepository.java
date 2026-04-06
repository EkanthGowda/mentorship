package com.mentorship.platform.repository;

import com.mentorship.platform.model.ChatMessage;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MessageRepository extends JpaRepository<ChatMessage, UUID> {

    List<ChatMessage> findBySession_IdOrderByCreatedAtAsc(UUID sessionId);
}
