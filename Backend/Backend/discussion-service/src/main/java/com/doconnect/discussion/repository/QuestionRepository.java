package com.doconnect.discussion.repository;

import com.doconnect.discussion.entity.Question;
import com.doconnect.discussion.entity.Status;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuestionRepository extends JpaRepository<Question, Long> {

    List<Question> findByStatusOrderByCreatedAtDesc(Status status);

    List<Question> findByUserIdOrderByCreatedAtDesc(Long userId);

    @Query("SELECT q FROM Question q WHERE q.status = 'APPROVED' AND " +
            "(LOWER(q.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(q.description) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
            "ORDER BY q.createdAt DESC")
    List<Question> searchByKeyword(@Param("keyword") String keyword);
}
