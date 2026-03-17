package com.doconnect.discussion.repository;

import com.doconnect.discussion.entity.AnswerLike;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AnswerLikeRepository extends JpaRepository<AnswerLike, Long> {

    Optional<AnswerLike> findByAnswerIdAndUserId(Long answerId, Long userId);

    long countByAnswerId(Long answerId);

    List<AnswerLike> findByAnswerId(Long answerId);
}
