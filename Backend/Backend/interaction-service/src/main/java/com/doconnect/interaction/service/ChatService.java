package com.doconnect.interaction.service;

import com.doconnect.interaction.dto.ConversationResponse;
import com.doconnect.interaction.dto.MessageResponse;
import com.doconnect.interaction.dto.SendMessageRequest;

import java.util.List;

public interface ChatService {

    MessageResponse sendMessage(SendMessageRequest request, Long senderId, String senderUsername);

    List<ConversationResponse> getConversations(Long userId);

    List<MessageResponse> getMessages(Long userId, Long otherUserId);
}
