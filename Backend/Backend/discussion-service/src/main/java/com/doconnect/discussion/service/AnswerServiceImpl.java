package com.doconnect.discussion.service;

import com.doconnect.discussion.dto.AnswerRequest;
import com.doconnect.discussion.dto.AnswerResponse;
import com.doconnect.discussion.dto.CommentResponse;
import com.doconnect.discussion.dto.MessageResponse;
import com.doconnect.discussion.entity.Answer;
import com.doconnect.discussion.entity.AnswerStatus;
import com.doconnect.discussion.exception.ResourceNotFoundException;
import com.doconnect.discussion.repository.AnswerLikeRepository;
import com.doconnect.discussion.repository.AnswerRepository;
import com.doconnect.discussion.repository.CommentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AnswerServiceImpl implements AnswerService {

    private final AnswerRepository answerRepository;
    private final AnswerLikeRepository answerLikeRepository;
    private final CommentRepository commentRepository;

    @Override
    public AnswerResponse createAnswer(Long questionId, AnswerRequest request, Long userId, String username) {
        Answer answer = new Answer();
        answer.setContent(request.getContent());
        answer.setQuestionId(questionId);
        answer.setUserId(userId);
        answer.setUsername(username);
        answer.setStatus(AnswerStatus.PENDING);
        answer.setLikeCount(0);

        answer = answerRepository.save(answer);
        return mapToResponse(answer, userId);
    }

    @Override
    public List<AnswerResponse> getAnswersByQuestionId(Long questionId, Long currentUserId) {
        return answerRepository.findByQuestionIdAndStatusOrderByLikeCountDesc(questionId, AnswerStatus.APPROVED)
                .stream()
                .map(answer -> mapToResponse(answer, currentUserId))
                .collect(Collectors.toList());
    }

    @Override
    public AnswerResponse getAnswerById(Long answerId) {
        Answer answer = answerRepository.findById(answerId)
                .orElseThrow(() -> new ResourceNotFoundException("Answer not found with id: " + answerId));
        return mapToResponse(answer, null);
    }

    @Override
    public List<AnswerResponse> getPendingAnswers() {
        return answerRepository.findByStatusOrderByCreatedAtDesc(AnswerStatus.PENDING).stream()
                .map(answer -> mapToResponse(answer, null))
                .collect(Collectors.toList());
    }

    @Override
    public MessageResponse approveAnswer(Long id) {
        Answer answer = answerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Answer not found with id: " + id));
        answer.setStatus(AnswerStatus.APPROVED);
        answerRepository.save(answer);
        return new MessageResponse("Answer approved successfully", true);
    }

    @Override
    public MessageResponse rejectAnswer(Long id) {
        Answer answer = answerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Answer not found with id: " + id));
        answer.setStatus(AnswerStatus.REJECTED);
        answerRepository.save(answer);
        return new MessageResponse("Answer rejected successfully", true);
    }

    @Override
    public MessageResponse deleteAnswer(Long id) {
        Answer answer = answerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Answer not found with id: " + id));
        answerRepository.delete(answer);
        return new MessageResponse("Answer deleted successfully", true);
    }

    private AnswerResponse mapToResponse(Answer answer, Long currentUserId) {
        boolean likedByCurrentUser = false;
        if (currentUserId != null) {
            likedByCurrentUser = answerLikeRepository
                    .findByAnswerIdAndUserId(answer.getId(), currentUserId).isPresent();
        }

        List<CommentResponse> comments = commentRepository
                .findByAnswerIdAndIsApprovedTrueOrderByCreatedAtAsc(answer.getId()).stream()
                .map(comment -> new CommentResponse(
                        comment.getId(),
                        comment.getContent(),
                        comment.getAnswerId(),
                        comment.getUserId(),
                        comment.getUsername(),
                        comment.getIsApproved(),
                        comment.getCreatedAt()))
                .collect(Collectors.toList());

        return new AnswerResponse(
                answer.getId(),
                answer.getContent(),
                answer.getQuestionId(),
                answer.getUserId(),
                answer.getUsername(),
                answer.getStatus().name(),
                answer.getLikeCount(),
                likedByCurrentUser,
                comments,
                answer.getCreatedAt(),
                answer.getUpdatedAt());
    }
}
