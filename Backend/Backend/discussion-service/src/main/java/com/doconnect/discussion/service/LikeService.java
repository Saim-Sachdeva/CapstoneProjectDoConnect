package com.doconnect.discussion.service;

import com.doconnect.discussion.dto.LikeResponse;
import com.doconnect.discussion.dto.LikesListResponse;
import com.doconnect.discussion.entity.Answer;
import com.doconnect.discussion.entity.AnswerLike;
import com.doconnect.discussion.exception.ResourceNotFoundException;
import com.doconnect.discussion.repository.AnswerLikeRepository;
import com.doconnect.discussion.repository.AnswerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LikeService {

    private final AnswerLikeRepository answerLikeRepository;
    private final AnswerRepository answerRepository;
    private final NotificationClient notificationClient;

    @Transactional
    public LikeResponse toggleLike(Long answerId, Long userId, String username) {
        Answer answer = answerRepository.findById(answerId)
                .orElseThrow(() -> new ResourceNotFoundException("Answer not found with id: " + answerId));

        Optional<AnswerLike> existingLike = answerLikeRepository.findByAnswerIdAndUserId(answerId, userId);

        if (existingLike.isPresent()) {
            answerLikeRepository.delete(existingLike.get());
            answer.setLikeCount(Math.max(0, answer.getLikeCount() - 1));
            answerRepository.save(answer);
            return new LikeResponse(false, answer.getLikeCount());
        } else {
            AnswerLike like = new AnswerLike();
            like.setAnswerId(answerId);
            like.setUserId(userId);
            like.setUsername(username);
            answerLikeRepository.save(like);
            answer.setLikeCount(answer.getLikeCount() + 1);
            answerRepository.save(answer);

            // Send notification to answer author about like
            notificationClient.sendNotification(answer.getUserId(), "Answer Liked",
                    "Your answer #" + answerId + " was liked by " + username,
                    "ANSWER_LIKED", answerId);

            return new LikeResponse(true, answer.getLikeCount());
        }
    }

    public List<LikesListResponse> getLikesByAnswerId(Long answerId) {
        Answer answer = answerRepository.findById(answerId)
                .orElseThrow(() -> new ResourceNotFoundException("Answer not found with id: " + answerId));

        return answerLikeRepository.findByAnswerId(answerId).stream()
                .map(like -> new LikesListResponse(
                        like.getUsername(),
                        like.getLikedAt()))
                .collect(Collectors.toList());
    }
}
