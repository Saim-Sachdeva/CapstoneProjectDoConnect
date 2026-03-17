package com.doconnect.interaction.repository;

import com.doconnect.interaction.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {

    @Query("SELECT m FROM Message m WHERE " +
            "(m.senderId = :userId AND m.receiverId = :otherUserId) OR " +
            "(m.senderId = :otherUserId AND m.receiverId = :userId) " +
            "ORDER BY m.createdAt ASC")
    List<Message> findMessagesBetweenUsers(@Param("userId") Long userId,
                                           @Param("otherUserId") Long otherUserId);

    @Query("SELECT DISTINCT CASE WHEN m.senderId = :userId THEN m.receiverId ELSE m.senderId END " +
            "FROM Message m WHERE m.senderId = :userId OR m.receiverId = :userId")
    List<Long> findConversationPartnerIds(@Param("userId") Long userId);

    @Query("SELECT m FROM Message m WHERE " +
            "((m.senderId = :userId AND m.receiverId = :otherUserId) OR " +
            "(m.senderId = :otherUserId AND m.receiverId = :userId)) " +
            "ORDER BY m.createdAt DESC LIMIT 1")
    Message findLastMessageBetweenUsers(@Param("userId") Long userId,
                                        @Param("otherUserId") Long otherUserId);

    @Query("SELECT COUNT(m) FROM Message m WHERE m.receiverId = :userId AND m.senderId = :otherUserId AND m.isRead = false")
    long countUnreadFromUser(@Param("userId") Long userId, @Param("otherUserId") Long otherUserId);

    @Modifying
    @Query("UPDATE Message m SET m.isRead = true WHERE m.senderId = :senderId AND m.receiverId = :receiverId AND m.isRead = false")
    void markMessagesAsRead(@Param("senderId") Long senderId, @Param("receiverId") Long receiverId);
}
