package com.mentorship.platform.repository;

import com.mentorship.platform.model.CodeSnapshot;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CodeSnapshotRepository extends JpaRepository<CodeSnapshot, UUID> {

    List<CodeSnapshot> findBySession_IdOrderByCreatedAtDesc(UUID sessionId);
}
