package com.mentorship.platform.service;

import com.mentorship.platform.dto.CodeSnapshotCreateRequest;
import com.mentorship.platform.dto.CodeSnapshotResponse;
import com.mentorship.platform.model.AppUser;
import com.mentorship.platform.model.CodeSnapshot;
import com.mentorship.platform.model.MentorshipSession;
import com.mentorship.platform.repository.CodeSnapshotRepository;
import com.mentorship.platform.repository.SessionRepository;
import com.mentorship.platform.repository.UserRepository;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class CodeSnapshotService {

    private final CodeSnapshotRepository codeSnapshotRepository;
    private final SessionRepository sessionRepository;
    private final UserRepository userRepository;

    public CodeSnapshotService(CodeSnapshotRepository codeSnapshotRepository, SessionRepository sessionRepository, UserRepository userRepository) {
        this.codeSnapshotRepository = codeSnapshotRepository;
        this.sessionRepository = sessionRepository;
        this.userRepository = userRepository;
    }

    public CodeSnapshotResponse createSnapshot(UUID sessionId, UUID authorId, CodeSnapshotCreateRequest request) {
        MentorshipSession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Session not found"));
        AppUser author = userRepository.findById(authorId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Author not found"));
        boolean participant = session.getMentor().getId().equals(author.getId())
                || (session.getStudent() != null && session.getStudent().getId().equals(author.getId()));
        if (!participant) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Author is not part of this session");
        }

        CodeSnapshot snapshot = new CodeSnapshot();
        snapshot.setSession(session);
        snapshot.setAuthor(author);
        snapshot.setCode(request.code());
        snapshot = codeSnapshotRepository.save(snapshot);
        return toResponse(snapshot);
    }

    public List<CodeSnapshotResponse> listSnapshots(UUID sessionId) {
        return codeSnapshotRepository.findBySession_IdOrderByCreatedAtDesc(sessionId).stream().map(this::toResponse).toList();
    }

    private CodeSnapshotResponse toResponse(CodeSnapshot snapshot) {
        return new CodeSnapshotResponse(
                snapshot.getId(),
                snapshot.getSession().getId(),
                snapshot.getAuthor().getId(),
                snapshot.getAuthor().getDisplayName(),
                snapshot.getCode(),
                snapshot.getCreatedAt());
    }
}
