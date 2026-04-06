package com.mentorship.platform.controller;

import com.mentorship.platform.dto.SessionCreateRequest;
import com.mentorship.platform.dto.SessionJoinRequest;
import com.mentorship.platform.dto.SessionResponse;
import com.mentorship.platform.service.SessionService;
import com.mentorship.platform.service.UserPrincipal;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/sessions")
public class SessionController {

    private final SessionService sessionService;

    public SessionController(SessionService sessionService) {
        this.sessionService = sessionService;
    }

    @PostMapping("/create")
    public SessionResponse create(@Valid @RequestBody SessionCreateRequest request, Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        return sessionService.createSession(userPrincipal.getUserId());
    }

    @PostMapping("/join")
    public SessionResponse join(@Valid @RequestBody SessionJoinRequest request, Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        return sessionService.joinSession(request.joinCode(), userPrincipal.getUserId());
    }

    @PostMapping("/{id}/end")
    public SessionResponse end(@PathVariable UUID id) {
        return sessionService.endSession(id);
    }

    @GetMapping("/{id}")
    public SessionResponse get(@PathVariable UUID id) {
        return sessionService.getSession(id);
    }

    @GetMapping
    public List<SessionResponse> mine(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        return sessionService.listSessionsForUser(userPrincipal.getUserId());
    }
}
