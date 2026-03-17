package com.doconnect.interaction.controller;

import com.doconnect.interaction.dto.ConversationResponse;
import com.doconnect.interaction.dto.MessageResponse;
import com.doconnect.interaction.dto.SendMessageRequest;
import com.doconnect.interaction.security.JwtTokenProvider;
import com.doconnect.interaction.service.ChatService;
import com.doconnect.interaction.service.NotificationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
@Slf4j
public class ChatController {

    private final ChatService chatService;
    private final JwtTokenProvider jwtTokenProvider;
    private final NotificationService notificationService;

    @PostMapping("/send")
    public ResponseEntity<MessageResponse> sendMessage(@Valid @RequestBody SendMessageRequest request,
            Authentication authentication) {
        String token = (String) authentication.getCredentials();
        Long senderId = jwtTokenProvider.getUserIdFromToken(token);
        String senderUsername = authentication.getName();

        MessageResponse response = chatService.sendMessage(request, senderId, senderUsername);

        // Send notification to receiver about new message (non-blocking)
        try {
            String truncatedMessage = request.getContent().length() > 100
                    ? request.getContent().substring(0, 100) + "..."
                    : request.getContent();

            notificationService.createNotification(
                    new com.doconnect.interaction.dto.NotificationRequest(
                            request.getReceiverId(),
                            "New Message",
                            "New message from " + senderUsername + ": " + truncatedMessage,
                            "CHAT_MESSAGE",
                            response.getId()));
        } catch (Exception e) {
            // Log but don't fail the message sending if notification fails
            log.error("Failed to send notification for message: {}", e.getMessage(), e);
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/conversations")
    public ResponseEntity<List<ConversationResponse>> getConversations(Authentication authentication) {
        String token = (String) authentication.getCredentials();
        Long userId = jwtTokenProvider.getUserIdFromToken(token);
        return ResponseEntity.ok(chatService.getConversations(userId));
    }

    @GetMapping("/messages/{otherUserId}")
    public ResponseEntity<List<MessageResponse>> getMessages(@PathVariable Long otherUserId,
            Authentication authentication) {
        String token = (String) authentication.getCredentials();
        Long userId = jwtTokenProvider.getUserIdFromToken(token);
        return ResponseEntity.ok(chatService.getMessages(userId, otherUserId));
    }
}
