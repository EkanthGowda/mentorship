package com.mentorship.platform.dto;

import java.time.Instant;
import java.util.UUID;

public record CodeSnapshotResponse(UUID id, UUID sessionId, UUID authorId, String authorName, String code, Instant createdAt) {
}
