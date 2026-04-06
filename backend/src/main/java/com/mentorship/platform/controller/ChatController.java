package com.mentorship.platform.controller;

import com.mentorship.platform.dto.ChatMessageRequest;
import com.mentorship.platform.dto.ChatMessageResponse;
import com.mentorship.platform.service.ChatService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/sessions")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @GetMapping("/{id}/messages")
    public List<ChatMessageResponse> messages(@PathVariable UUID id) {
        return chatService.listMessages(id);
    }

    @PostMapping("/messages")
    public ChatMessageResponse send(@Valid @RequestBody ChatMessageRequest request) {
        return chatService.sendMessage(request);
    }
}
