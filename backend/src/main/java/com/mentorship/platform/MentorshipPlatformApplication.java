package com.mentorship.platform;

import com.mentorship.platform.config.JwtProperties;
import com.mentorship.platform.config.PlatformProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan(basePackageClasses = {JwtProperties.class, PlatformProperties.class})
public class MentorshipPlatformApplication {

    public static void main(String[] args) {
        SpringApplication.run(MentorshipPlatformApplication.class, args);
    }
}
