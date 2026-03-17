package com.doconnect.discussion.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CommentResponse {
    private Long id;
    private String content;
    private Long answerId;
    private Long userId;
    private String username;
    private Boolean isApproved;
    private LocalDateTime createdAt;
}
