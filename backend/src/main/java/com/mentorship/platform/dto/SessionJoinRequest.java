package com.mentorship.platform.dto;

import jakarta.validation.constraints.NotBlank;

public record SessionJoinRequest(@NotBlank String joinCode) {
}
