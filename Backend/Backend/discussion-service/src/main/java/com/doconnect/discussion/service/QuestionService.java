package com.doconnect.discussion.service;

import com.doconnect.discussion.dto.MessageResponse;
import com.doconnect.discussion.dto.QuestionRequest;
import com.doconnect.discussion.dto.QuestionResponse;

import java.util.List;

public interface QuestionService {

    QuestionResponse createQuestion(QuestionRequest request, Long userId, String username);

    List<QuestionResponse> getAllApprovedQuestions();

    List<QuestionResponse> searchQuestions(String keyword);

    QuestionResponse getQuestionById(Long id);

    QuestionResponse updateQuestion(Long id, QuestionRequest request, Long userId);

    MessageResponse deleteQuestion(Long id);

    List<QuestionResponse> getPendingQuestions();

    MessageResponse approveQuestion(Long id);

    MessageResponse rejectQuestion(Long id);

    MessageResponse closeQuestion(Long id);
}
