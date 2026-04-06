package com.mentorship.platform.controller;

import com.mentorship.platform.dto.CodeSnapshotCreateRequest;
import com.mentorship.platform.dto.CodeSnapshotResponse;
import com.mentorship.platform.service.CodeSnapshotService;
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
public class CodeSnapshotController {

    private final CodeSnapshotService codeSnapshotService;

    public CodeSnapshotController(CodeSnapshotService codeSnapshotService) {
        this.codeSnapshotService = codeSnapshotService;
    }

    @PostMapping("/{id}/snapshots")
    public CodeSnapshotResponse create(@PathVariable UUID id, @Valid @RequestBody CodeSnapshotCreateRequest request, Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        return codeSnapshotService.createSnapshot(id, userPrincipal.getUserId(), request);
    }

    @GetMapping("/{id}/snapshots")
    public List<CodeSnapshotResponse> list(@PathVariable UUID id) {
        return codeSnapshotService.listSnapshots(id);
    }
}
