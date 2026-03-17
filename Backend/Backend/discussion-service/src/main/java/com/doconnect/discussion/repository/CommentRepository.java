package com.doconnect.discussion.repository;

import com.doconnect.discussion.entity.Comment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long> {

    List<Comment> findByAnswerIdOrderByCreatedAtAsc(Long answerId);

    List<Comment> findByAnswerIdAndIsApprovedTrueOrderByCreatedAtAsc(Long answerId);

    List<Comment> findByIsApprovedFalseOrderByCreatedAtDesc();
}
