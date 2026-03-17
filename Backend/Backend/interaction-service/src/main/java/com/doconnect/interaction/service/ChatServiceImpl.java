package com.doconnect.interaction.service;

import com.doconnect.interaction.dto.ConversationResponse;
import com.doconnect.interaction.dto.MessageResponse;
import com.doconnect.interaction.dto.SendMessageRequest;
import com.doconnect.interaction.entity.Message;
import com.doconnect.interaction.repository.MessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ChatServiceImpl implements ChatService {

    private final MessageRepository messageRepository;

    @Override
    public MessageResponse sendMessage(SendMessageRequest request, Long senderId, String senderUsername) {
        Message message = new Message();
        message.setSenderId(senderId);
        message.setReceiverId(request.getReceiverId());
        message.setSenderUsername(senderUsername);
        message.setReceiverUsername(request.getReceiverUsername());
        message.setContent(request.getContent());
        message.setIsRead(false);

        message = messageRepository.save(message);
        return mapToResponse(message);
    }

    @Override
    public List<ConversationResponse> getConversations(Long userId) {
        List<Long> partnerIds = messageRepository.findConversationPartnerIds(userId);
        List<ConversationResponse> conversations = new ArrayList<>();

        for (Long partnerId : partnerIds) {
            Message lastMessage = messageRepository.findLastMessageBetweenUsers(userId, partnerId);
            if (lastMessage == null) continue;

            long unreadCount = messageRepository.countUnreadFromUser(userId, partnerId);

            String partnerUsername = lastMessage.getSenderId().equals(userId)
                    ? lastMessage.getReceiverUsername()
                    : lastMessage.getSenderUsername();

            conversations.add(new ConversationResponse(
                    partnerId,
                    partnerUsername,
                    lastMessage.getContent(),
                    lastMessage.getCreatedAt(),
                    unreadCount
            ));
        }

        conversations.sort(Comparator.comparing(ConversationResponse::getLastMessageTime).reversed());
        return conversations;
    }

    @Override
    @Transactional
    public List<MessageResponse> getMessages(Long userId, Long otherUserId) {
        messageRepository.markMessagesAsRead(otherUserId, userId);

        return messageRepository.findMessagesBetweenUsers(userId, otherUserId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private MessageResponse mapToResponse(Message message) {
        return new MessageResponse(
                message.getId(),
                message.getSenderId(),
                message.getReceiverId(),
                message.getSenderUsername(),
                message.getReceiverUsername(),
                message.getContent(),
                message.getIsRead(),
                message.getCreatedAt()
        );
    }
}
