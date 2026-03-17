package com.doconnect.discussion.repository;

import com.doconnect.discussion.entity.Answer;
import com.doconnect.discussion.entity.AnswerStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AnswerRepository extends JpaRepository<Answer, Long> {

    List<Answer> findByQuestionIdOrderByCreatedAtDesc(Long questionId);

    List<Answer> findByQuestionIdAndStatusOrderByLikeCountDesc(Long questionId, AnswerStatus status);

    List<Answer> findByStatusOrderByCreatedAtDesc(AnswerStatus status);
}
