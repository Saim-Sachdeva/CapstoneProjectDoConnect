package com.doconnect.discussion.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class LikesListResponse {
    private String username;
    private LocalDateTime likedAt;
}
