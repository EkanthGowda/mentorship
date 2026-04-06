package com.mentorship.platform.dto;

import jakarta.validation.constraints.NotBlank;

public record ChatMessageRequest(@NotBlank String sessionId, @NotBlank String senderId, @NotBlank String message) {
}
