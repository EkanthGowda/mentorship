package com.mentorship.platform.dto;

import jakarta.validation.constraints.NotBlank;

public record CodeSnapshotCreateRequest(@NotBlank String code) {
}
