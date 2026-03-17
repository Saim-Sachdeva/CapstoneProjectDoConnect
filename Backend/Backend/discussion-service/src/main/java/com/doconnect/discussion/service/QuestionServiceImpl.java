package com.doconnect.discussion.service;

import com.doconnect.discussion.dto.MessageResponse;
import com.doconnect.discussion.dto.QuestionRequest;
import com.doconnect.discussion.dto.QuestionResponse;
import com.doconnect.discussion.entity.AnswerStatus;
import com.doconnect.discussion.entity.Question;
import com.doconnect.discussion.entity.Status;
import com.doconnect.discussion.exception.BadRequestException;
import com.doconnect.discussion.exception.ResourceNotFoundException;
import com.doconnect.discussion.repository.AnswerRepository;
import com.doconnect.discussion.repository.QuestionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class QuestionServiceImpl implements QuestionService {

    private final QuestionRepository questionRepository;
    private final AnswerRepository answerRepository;

    @Override
    public QuestionResponse createQuestion(QuestionRequest request, Long userId, String username) {
        Question question = new Question();
        question.setTitle(request.getTitle());
        question.setDescription(request.getDescription());
        question.setUserId(userId);
        question.setUsername(username);
        question.setStatus(Status.PENDING);

        question = questionRepository.save(question);
        return mapToResponse(question);
    }

    @Override
    public List<QuestionResponse> getAllApprovedQuestions() {
        return questionRepository.findByStatusOrderByCreatedAtDesc(Status.APPROVED).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<QuestionResponse> searchQuestions(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return getAllApprovedQuestions();
        }
        return questionRepository.searchByKeyword(keyword).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public QuestionResponse getQuestionById(Long id) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found with id: " + id));
        return mapToResponse(question);
    }

    @Override
    public QuestionResponse updateQuestion(Long id, QuestionRequest request, Long userId) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found with id: " + id));

        if (!question.getUserId().equals(userId)) {
            throw new BadRequestException("You can only update your own questions");
        }

        question.setTitle(request.getTitle());
        question.setDescription(request.getDescription());
        question = questionRepository.save(question);
        return mapToResponse(question);
    }

    @Override
    public MessageResponse deleteQuestion(Long id) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found with id: " + id));
        questionRepository.delete(question);
        return new MessageResponse("Question deleted successfully", true);
    }

    @Override
    public List<QuestionResponse> getPendingQuestions() {
        return questionRepository.findByStatusOrderByCreatedAtDesc(Status.PENDING).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public MessageResponse approveQuestion(Long id) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found with id: " + id));
        question.setStatus(Status.APPROVED);
        questionRepository.save(question);
        return new MessageResponse("Question approved successfully", true);
    }

    @Override
    public MessageResponse rejectQuestion(Long id) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found with id: " + id));
        question.setStatus(Status.REJECTED);
        questionRepository.save(question);
        return new MessageResponse("Question rejected successfully", true);
    }

    @Override
    public MessageResponse closeQuestion(Long id) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found with id: " + id));
        question.setStatus(Status.CLOSED);
        questionRepository.save(question);
        return new MessageResponse("Question closed successfully", true);
    }

    private QuestionResponse mapToResponse(Question question) {
        int answerCount = answerRepository
                .findByQuestionIdAndStatusOrderByLikeCountDesc(question.getId(), AnswerStatus.APPROVED).size();

        return new QuestionResponse(
                question.getId(),
                question.getTitle(),
                question.getDescription(),
                question.getUserId(),
                question.getUsername(),
                question.getStatus().name(),
                answerCount,
                question.getCreatedAt(),
                question.getUpdatedAt()
        );
    }
}
