package com.mentorship.platform.controller;

import com.mentorship.platform.dto.AuthResponse;
import com.mentorship.platform.dto.LoginRequest;
import com.mentorship.platform.dto.RegisterRequest;
import com.mentorship.platform.model.AppUser;
import com.mentorship.platform.service.AuthService;
import com.mentorship.platform.service.JwtService;
import com.mentorship.platform.service.UserPrincipal;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtService jwtService;

    public AuthController(AuthService authService, JwtService jwtService) {
        this.authService = authService;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/me")
    public AuthResponse me(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        AppUser user = userPrincipal.getUser();
        return new AuthResponse(jwtService.generateToken(user), user.getId(), user.getEmail(), user.getDisplayName(), user.getRole());
    }
}
