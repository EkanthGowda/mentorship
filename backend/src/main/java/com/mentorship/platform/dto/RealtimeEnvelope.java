package com.mentorship.platform.dto;

public record RealtimeEnvelope(String type, String sessionId, String senderId, String payload) {
}
