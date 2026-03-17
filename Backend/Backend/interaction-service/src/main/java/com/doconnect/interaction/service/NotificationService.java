package com.doconnect.interaction.service;

import com.doconnect.interaction.dto.NotificationRequest;
import com.doconnect.interaction.dto.NotificationResponse;

import java.util.List;

public interface NotificationService {

    NotificationResponse createNotification(NotificationRequest request);

    List<NotificationResponse> getNotifications(Long userId);

    NotificationResponse markAsRead(Long notificationId);

    long getUnreadCount(Long userId);
}
