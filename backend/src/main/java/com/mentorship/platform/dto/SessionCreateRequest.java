package com.mentorship.platform.dto;

import jakarta.validation.constraints.NotBlank;

public record SessionCreateRequest(@NotBlank String mentorId) {
}
