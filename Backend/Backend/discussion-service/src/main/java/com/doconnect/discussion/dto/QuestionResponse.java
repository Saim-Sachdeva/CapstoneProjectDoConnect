package com.doconnect.discussion.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QuestionResponse {
    private Long id;
    private String title;
    private String description;
    private Long userId;
    private String username;
    private String status;
    private int answerCount;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
