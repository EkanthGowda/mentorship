package com.mentorship.platform.config;

import com.mentorship.platform.model.AppUser;
import com.mentorship.platform.model.Role;
import com.mentorship.platform.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedUsers(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (!userRepository.existsByEmailIgnoreCase("mentor@example.com")) {
                AppUser mentor = new AppUser();
                mentor.setEmail("mentor@example.com");
                mentor.setDisplayName("Demo Mentor");
                mentor.setRole(Role.MENTOR);
                mentor.setPasswordHash(passwordEncoder.encode("Password123!"));
                userRepository.save(mentor);
            }

            if (!userRepository.existsByEmailIgnoreCase("student@example.com")) {
                AppUser student = new AppUser();
                student.setEmail("student@example.com");
                student.setDisplayName("Demo Student");
                student.setRole(Role.STUDENT);
                student.setPasswordHash(passwordEncoder.encode("Password123!"));
                userRepository.save(student);
            }
        };
    }
}
