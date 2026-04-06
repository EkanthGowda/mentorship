package com.mentorship.platform.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app.cors")
public record PlatformProperties(String allowedOrigins) {
}
