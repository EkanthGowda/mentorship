package com.mentorship.platform.repository;

import com.mentorship.platform.model.MentorshipSession;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SessionRepository extends JpaRepository<MentorshipSession, UUID> {

    Optional<MentorshipSession> findByJoinCodeIgnoreCase(String joinCode);

    List<MentorshipSession> findAllByMentor_IdOrStudent_Id(UUID mentorId, UUID studentId);
}
