package com.mentorship.platform.websocket;

import com.mentorship.platform.dto.RealtimeEnvelope;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
public class RealtimeController {

    private final SimpMessagingTemplate messagingTemplate;

    public RealtimeController(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    @MessageMapping("/code")
    public void syncCode(@Payload RealtimeEnvelope envelope) {
        messagingTemplate.convertAndSend("/topic/session/" + envelope.sessionId() + "/code", envelope);
    }

    @MessageMapping("/chat")
    public void syncChat(@Payload RealtimeEnvelope envelope) {
        messagingTemplate.convertAndSend("/topic/session/" + envelope.sessionId() + "/chat", envelope);
    }

    @MessageMapping("/signal")
    public void syncSignal(@Payload RealtimeEnvelope envelope) {
        messagingTemplate.convertAndSend("/topic/session/" + envelope.sessionId() + "/signal", envelope);
    }
}
