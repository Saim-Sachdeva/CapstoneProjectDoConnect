package com.doconnect.discussion.service;

import com.doconnect.discussion.dto.CommentRequest;
import com.doconnect.discussion.dto.CommentResponse;
import com.doconnect.discussion.dto.MessageResponse;
import com.doconnect.discussion.entity.Answer;
import com.doconnect.discussion.entity.Comment;
import com.doconnect.discussion.exception.ResourceNotFoundException;
import com.doconnect.discussion.repository.AnswerRepository;
import com.doconnect.discussion.repository.CommentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CommentService {

    private final CommentRepository commentRepository;
    private final AnswerRepository answerRepository;
    private final NotificationClient notificationClient;

    public CommentResponse addComment(Long answerId, CommentRequest request, Long userId, String username) {
        Answer answer = answerRepository.findById(answerId)
                .orElseThrow(() -> new ResourceNotFoundException("Answer not found with id: " + answerId));

        Comment comment = new Comment();
        comment.setContent(request.getContent());
        comment.setAnswerId(answerId);
        comment.setUserId(userId);
        comment.setUsername(username);
        comment.setIsApproved(false); // New comments require admin approval

        comment = commentRepository.save(comment);

        // Send notification to admin about new comment
        notificationClient.sendNotification(null, "New Comment",
                "New comment by " + username + " on answer #" + answerId,
                "COMMENT_ADDED", comment.getId());

        return mapToResponse(comment);
    }

    public List<CommentResponse> getCommentsByAnswerId(Long answerId) {
        return commentRepository.findByAnswerIdAndIsApprovedTrueOrderByCreatedAtAsc(answerId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<CommentResponse> getPendingComments() {
        return commentRepository.findByIsApprovedFalseOrderByCreatedAtDesc().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public MessageResponse approveComment(Long id) {
        Comment comment = commentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Comment not found with id: " + id));
        comment.setIsApproved(true);
        commentRepository.save(comment);

        // Send notification to comment author about approval
        notificationClient.sendNotification(comment.getUserId(), "Comment Approved",
                "Your comment on answer #" + comment.getAnswerId() + " has been approved",
                "COMMENT_APPROVED", comment.getId());

        return new MessageResponse("Comment approved successfully", true);
    }

    public MessageResponse rejectComment(Long id) {
        Comment comment = commentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Comment not found with id: " + id));
        comment.setIsApproved(false);
        commentRepository.save(comment);

        // Send notification to comment author about rejection
        notificationClient.sendNotification(comment.getUserId(), "Comment Rejected",
                "Your comment on answer #" + comment.getAnswerId() + " has been rejected",
                "COMMENT_REJECTED", comment.getId());

        return new MessageResponse("Comment rejected successfully", true);
    }

    public MessageResponse deleteComment(Long id) {
        Comment comment = commentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Comment not found with id: " + id));
        commentRepository.delete(comment);
        return new MessageResponse("Comment deleted successfully", true);
    }

    private CommentResponse mapToResponse(Comment comment) {
        return new CommentResponse(
                comment.getId(),
                comment.getContent(),
                comment.getAnswerId(),
                comment.getUserId(),
                comment.getUsername(),
                comment.getIsApproved(),
                comment.getCreatedAt());
    }
}
