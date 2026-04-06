package com.mentorship.platform.dto;

import java.time.Instant;
import java.util.UUID;

public record ChatMessageResponse(UUID id, UUID sessionId, UUID senderId, String senderName, String message, Instant createdAt) {
}
