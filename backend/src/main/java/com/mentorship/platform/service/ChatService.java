package com.mentorship.platform.service;

import com.mentorship.platform.dto.ChatMessageRequest;
import com.mentorship.platform.dto.ChatMessageResponse;
import com.mentorship.platform.model.AppUser;
import com.mentorship.platform.model.ChatMessage;
import com.mentorship.platform.model.MentorshipSession;
import com.mentorship.platform.repository.MessageRepository;
import com.mentorship.platform.repository.SessionRepository;
import com.mentorship.platform.repository.UserRepository;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class ChatService {

    private final MessageRepository messageRepository;
    private final SessionRepository sessionRepository;
    private final UserRepository userRepository;

    public ChatService(MessageRepository messageRepository, SessionRepository sessionRepository, UserRepository userRepository) {
        this.messageRepository = messageRepository;
        this.sessionRepository = sessionRepository;
        this.userRepository = userRepository;
    }

    public ChatMessageResponse sendMessage(ChatMessageRequest request) {
        MentorshipSession session = sessionRepository.findById(UUID.fromString(request.sessionId()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Session not found"));
        AppUser sender = userRepository.findById(UUID.fromString(request.senderId()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Sender not found"));
        boolean participant = session.getMentor().getId().equals(sender.getId())
            || (session.getStudent() != null && session.getStudent().getId().equals(sender.getId()));
        if (!participant) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Sender is not part of this session");
        }
        ChatMessage message = new ChatMessage();
        message.setSession(session);
        message.setSender(sender);
        message.setMessage(request.message());
        message = messageRepository.save(message);
        return toResponse(message);
    }

    public List<ChatMessageResponse> listMessages(UUID sessionId) {
        return messageRepository.findBySession_IdOrderByCreatedAtAsc(sessionId).stream().map(this::toResponse).toList();
    }

    private ChatMessageResponse toResponse(ChatMessage message) {
        return new ChatMessageResponse(
                message.getId(),
                message.getSession().getId(),
                message.getSender().getId(),
                message.getSender().getDisplayName(),
                message.getMessage(),
                message.getCreatedAt());
    }
}
