package com.mentorship.platform.dto;

import com.mentorship.platform.model.SessionStatus;
import java.time.Instant;
import java.util.UUID;

public record SessionResponse(
        UUID id,
        String joinCode,
        SessionStatus status,
        UUID mentorId,
        String mentorName,
        UUID studentId,
        String studentName,
        Instant createdAt,
        Instant startedAt,
        Instant endedAt) {
}
