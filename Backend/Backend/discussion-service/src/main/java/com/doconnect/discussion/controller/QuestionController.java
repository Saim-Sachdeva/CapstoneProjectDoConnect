package com.doconnect.discussion.controller;

import com.doconnect.discussion.dto.MessageResponse;
import com.doconnect.discussion.dto.QuestionRequest;
import com.doconnect.discussion.dto.QuestionResponse;
import com.doconnect.discussion.security.JwtTokenProvider;
import com.doconnect.discussion.service.NotificationClient;
import com.doconnect.discussion.service.QuestionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
@RequiredArgsConstructor
public class QuestionController {

    private final QuestionService questionService;
    private final JwtTokenProvider jwtTokenProvider;
    private final NotificationClient notificationClient;

    @PostMapping
    public ResponseEntity<QuestionResponse> createQuestion(@Valid @RequestBody QuestionRequest request,
            Authentication authentication) {
        String token = (String) authentication.getCredentials();
        Long userId = jwtTokenProvider.getUserIdFromToken(token);
        String username = authentication.getName();

        QuestionResponse response = questionService.createQuestion(request, userId, username);

        notificationClient.sendNotification(null, "New Question",
                "New question posted by " + username + ": " + request.getTitle(),
                "NEW_QUESTION", response.getId());

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<QuestionResponse>> getAllApprovedQuestions() {
        return ResponseEntity.ok(questionService.getAllApprovedQuestions());
    }

    @GetMapping("/search")
    public ResponseEntity<List<QuestionResponse>> searchQuestions(@RequestParam(required = false) String keyword) {
        return ResponseEntity.ok(questionService.searchQuestions(keyword));
    }

    @GetMapping("/{id}")
    public ResponseEntity<QuestionResponse> getQuestionById(@PathVariable Long id) {
        return ResponseEntity.ok(questionService.getQuestionById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<QuestionResponse> updateQuestion(@PathVariable Long id,
            @Valid @RequestBody QuestionRequest request,
            Authentication authentication) {
        String token = (String) authentication.getCredentials();
        Long userId = jwtTokenProvider.getUserIdFromToken(token);
        return ResponseEntity.ok(questionService.updateQuestion(id, request, userId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<MessageResponse> deleteQuestion(@PathVariable Long id) {
        return ResponseEntity.ok(questionService.deleteQuestion(id));
    }

    @GetMapping("/pending")
    public ResponseEntity<List<QuestionResponse>> getPendingQuestions() {
        return ResponseEntity.ok(questionService.getPendingQuestions());
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<MessageResponse> approveQuestion(@PathVariable Long id) {
        QuestionResponse question = questionService.getQuestionById(id);
        MessageResponse response = questionService.approveQuestion(id);

        // Send notification to question author about approval
        notificationClient.sendNotification(question.getUserId(), "Question Approved",
                "Your question \"" + question.getTitle() + "\" has been approved",
                "QUESTION_APPROVED", id);

        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<MessageResponse> rejectQuestion(@PathVariable Long id) {
        QuestionResponse question = questionService.getQuestionById(id);
        MessageResponse response = questionService.rejectQuestion(id);

        // Send notification to question author about rejection
        notificationClient.sendNotification(question.getUserId(), "Question Rejected",
                "Your question \"" + question.getTitle() + "\" has been rejected",
                "QUESTION_REJECTED", id);

        return ResponseEntity.ok(response);
    }
}
