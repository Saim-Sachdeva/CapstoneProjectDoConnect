package com.doconnect.discussion.controller;

import com.doconnect.discussion.dto.*;
import com.doconnect.discussion.security.JwtTokenProvider;
import com.doconnect.discussion.service.AnswerService;
import com.doconnect.discussion.service.CommentService;
import com.doconnect.discussion.service.LikeService;
import com.doconnect.discussion.service.NotificationClient;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class AnswerController {

    private final AnswerService answerService;
    private final LikeService likeService;
    private final CommentService commentService;
    private final JwtTokenProvider jwtTokenProvider;
    private final NotificationClient notificationClient;

    @PostMapping("/api/questions/{questionId}/answers")
    public ResponseEntity<AnswerResponse> createAnswer(@PathVariable Long questionId,
            @Valid @RequestBody AnswerRequest request,
            Authentication authentication) {
        String token = (String) authentication.getCredentials();
        Long userId = jwtTokenProvider.getUserIdFromToken(token);
        String username = authentication.getName();

        AnswerResponse response = answerService.createAnswer(questionId, request, userId, username);

        notificationClient.sendNotification(null, "New Answer",
                "New answer posted by " + username + " on question #" + questionId,
                "NEW_ANSWER", questionId);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/api/questions/{questionId}/answers")
    public ResponseEntity<List<AnswerResponse>> getAnswersByQuestionId(@PathVariable Long questionId,
            Authentication authentication) {
        String token = (String) authentication.getCredentials();
        Long userId = jwtTokenProvider.getUserIdFromToken(token);
        return ResponseEntity.ok(answerService.getAnswersByQuestionId(questionId, userId));
    }

    @GetMapping("/api/answers/pending")
    public ResponseEntity<List<AnswerResponse>> getPendingAnswers() {
        return ResponseEntity.ok(answerService.getPendingAnswers());
    }

    @PutMapping("/api/answers/{id}/approve")
    public ResponseEntity<MessageResponse> approveAnswer(@PathVariable Long id) {
        AnswerResponse answer = answerService.getAnswerById(id);
        MessageResponse response = answerService.approveAnswer(id);

        // Send notification to answer author about approval
        notificationClient.sendNotification(answer.getUserId(), "Answer Approved",
                "Your answer on question #" + answer.getQuestionId() + " has been approved",
                "ANSWER_APPROVED", id);

        return ResponseEntity.ok(response);
    }

    @PutMapping("/api/answers/{id}/reject")
    public ResponseEntity<MessageResponse> rejectAnswer(@PathVariable Long id) {
        AnswerResponse answer = answerService.getAnswerById(id);
        MessageResponse response = answerService.rejectAnswer(id);

        // Send notification to answer author about rejection
        notificationClient.sendNotification(answer.getUserId(), "Answer Rejected",
                "Your answer on question #" + answer.getQuestionId() + " has been rejected",
                "ANSWER_REJECTED", id);

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/api/answers/{id}")
    public ResponseEntity<MessageResponse> deleteAnswer(@PathVariable Long id) {
        return ResponseEntity.ok(answerService.deleteAnswer(id));
    }

    @PostMapping("/api/answers/{id}/like")
    public ResponseEntity<LikeResponse> toggleLike(@PathVariable Long id,
            Authentication authentication) {
        String token = (String) authentication.getCredentials();
        Long userId = jwtTokenProvider.getUserIdFromToken(token);
        String username = authentication.getName();
        return ResponseEntity.ok(likeService.toggleLike(id, userId, username));
    }

    @GetMapping("/api/answers/{answerId}/likes")
    public ResponseEntity<LikesResponse> getLikes(@PathVariable Long answerId) {
        var likes = likeService.getLikesByAnswerId(answerId);
        return ResponseEntity.ok(LikesResponse.builder()
                .likes(likes)
                .build());
    }

    @PostMapping("/api/answers/{answerId}/comments")
    public ResponseEntity<CommentResponse> addComment(@PathVariable Long answerId,
            @Valid @RequestBody CommentRequest request,
            Authentication authentication) {
        String token = (String) authentication.getCredentials();
        Long userId = jwtTokenProvider.getUserIdFromToken(token);
        String username = authentication.getName();
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(commentService.addComment(answerId, request, userId, username));
    }

    @GetMapping("/api/answers/{answerId}/comments")
    public ResponseEntity<List<CommentResponse>> getComments(@PathVariable Long answerId) {
        return ResponseEntity.ok(commentService.getCommentsByAnswerId(answerId));
    }

    @GetMapping("/api/comments/pending")
    public ResponseEntity<List<CommentResponse>> getPendingComments() {
        return ResponseEntity.ok(commentService.getPendingComments());
    }

    @PutMapping("/api/comments/{id}/approve")
    public ResponseEntity<MessageResponse> approveComment(@PathVariable Long id) {
        return ResponseEntity.ok(commentService.approveComment(id));
    }

    @PutMapping("/api/comments/{id}/reject")
    public ResponseEntity<MessageResponse> rejectComment(@PathVariable Long id) {
        return ResponseEntity.ok(commentService.rejectComment(id));
    }

    @DeleteMapping("/api/comments/{id}")
    public ResponseEntity<MessageResponse> deleteComment(@PathVariable Long id) {
        return ResponseEntity.ok(commentService.deleteComment(id));
    }
}
