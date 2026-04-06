package com.mentorship.platform.service;

import com.mentorship.platform.dto.SessionResponse;
import com.mentorship.platform.model.AppUser;
import com.mentorship.platform.model.MentorshipSession;
import com.mentorship.platform.model.Role;
import com.mentorship.platform.model.SessionStatus;
import com.mentorship.platform.repository.SessionRepository;
import com.mentorship.platform.repository.UserRepository;
import java.time.Instant;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class SessionService {

    private final SessionRepository sessionRepository;
    private final UserRepository userRepository;

    public SessionService(SessionRepository sessionRepository, UserRepository userRepository) {
        this.sessionRepository = sessionRepository;
        this.userRepository = userRepository;
    }

    public SessionResponse createSession(UUID mentorId) {
        AppUser mentor = userRepository.findById(mentorId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Mentor not found"));
        if (mentor.getRole() != Role.MENTOR) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only mentors can create sessions");
        }
        MentorshipSession session = new MentorshipSession();
        session.setMentor(mentor);
        session.setJoinCode(generateJoinCode());
        session.setStatus(SessionStatus.WAITING);
        session = sessionRepository.save(session);
        return toResponse(session);
    }

    public SessionResponse joinSession(String joinCode, UUID studentId) {
        MentorshipSession session = sessionRepository.findByJoinCodeIgnoreCase(joinCode)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Session not found"));
        AppUser student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));
        if (student.getRole() != Role.STUDENT) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only students can join sessions");
        }
        session.setStudent(student);
        session.setStatus(SessionStatus.ACTIVE);
        session.setStartedAt(Instant.now());
        session = sessionRepository.save(session);
        return toResponse(session);
    }

    public SessionResponse getSession(UUID id) {
        return toResponse(sessionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Session not found")));
    }

    public SessionResponse endSession(UUID id) {
        MentorshipSession session = sessionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Session not found"));
        session.setStatus(SessionStatus.ENDED);
        session.setEndedAt(Instant.now());
        session = sessionRepository.save(session);
        return toResponse(session);
    }

    public List<SessionResponse> listSessionsForUser(UUID userId) {
        return sessionRepository.findAllByMentor_IdOrStudent_Id(userId, userId).stream()
                .map(this::toResponse)
                .toList();
    }

    private String generateJoinCode() {
        int value = ThreadLocalRandom.current().nextInt(100000, 999999);
        return String.valueOf(value);
    }

    private SessionResponse toResponse(MentorshipSession session) {
        return new SessionResponse(
                session.getId(),
                session.getJoinCode(),
                session.getStatus(),
                session.getMentor() != null ? session.getMentor().getId() : null,
                session.getMentor() != null ? session.getMentor().getDisplayName() : null,
                session.getStudent() != null ? session.getStudent().getId() : null,
                session.getStudent() != null ? session.getStudent().getDisplayName() : null,
                session.getCreatedAt(),
                session.getStartedAt(),
                session.getEndedAt());
    }
}
