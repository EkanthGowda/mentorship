package com.mentorship.platform.dto;

import com.mentorship.platform.model.Role;
import java.util.UUID;

public record AuthResponse(
        String token,
        UUID userId,
        String email,
        String displayName,
        Role role) {
}
