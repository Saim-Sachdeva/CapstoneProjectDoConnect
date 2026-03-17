package com.doconnect.discussion.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Component
@RequiredArgsConstructor
@Slf4j
public class NotificationClient {

    private final RestTemplate restTemplate;

    private static final String INTERACTION_SERVICE_URL = "http://INTERACTION-SERVICE/api/notifications";
    private static final Long ADMIN_USER_ID = 1L; // Default admin ID

    public void sendNotification(Long userId, String title, String message, String type, Long referenceId) {
        try {
            // If userId is null (admin notification), use admin user ID
            if (userId == null) {
                userId = ADMIN_USER_ID;
            }

            Map<String, Object> request = new HashMap<>();
            request.put("userId", userId);
            request.put("title", title);
            request.put("message", message);
            request.put("type", type);
            request.put("referenceId", referenceId);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(request, headers);

            restTemplate.postForObject(INTERACTION_SERVICE_URL, entity, Object.class);
            log.debug("Notification sent successfully for user: {}, type: {}", userId, type);
        } catch (Exception e) {
            log.error("Failed to send notification to Interaction Service: {}", e.getMessage(), e);
        }
    }
}
