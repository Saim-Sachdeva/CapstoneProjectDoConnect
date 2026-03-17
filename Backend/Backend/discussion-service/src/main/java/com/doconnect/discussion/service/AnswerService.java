package com.doconnect.discussion.service;

import com.doconnect.discussion.dto.AnswerRequest;
import com.doconnect.discussion.dto.AnswerResponse;
import com.doconnect.discussion.dto.MessageResponse;

import java.util.List;

public interface AnswerService {

    AnswerResponse createAnswer(Long questionId, AnswerRequest request, Long userId, String username);

    List<AnswerResponse> getAnswersByQuestionId(Long questionId, Long currentUserId);

    AnswerResponse getAnswerById(Long answerId);

    List<AnswerResponse> getPendingAnswers();

    MessageResponse approveAnswer(Long id);

    MessageResponse rejectAnswer(Long id);

    MessageResponse deleteAnswer(Long id);
}
