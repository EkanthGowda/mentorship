package com.mentorship.platform.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI mentorshipOpenApi() {
        return new OpenAPI().info(new Info()
                .title("Mentorship Platform API")
                .version("1.0.0")
                .description("JWT-secured mentoring, sessions, chat, code snapshots, and realtime signaling API."));
    }
}
