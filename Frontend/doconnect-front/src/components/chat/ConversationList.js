import React from 'react';
import { ListGroup, Badge } from 'react-bootstrap';

const ConversationList = ({ conversations, selectedUserId, onSelect }) => {
  const formatTime = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <ListGroup variant="flush">
      {conversations.length === 0 ? (
        <ListGroup.Item className="text-muted text-center py-4">
          No conversations yet
        </ListGroup.Item>
      ) : (
        conversations.map((conv) => (
          <ListGroup.Item
            key={conv.userId}
            action
            active={conv.userId === selectedUserId}
            onClick={() => onSelect(conv)}
            className="d-flex justify-content-between align-items-start"
          >
            <div className="ms-2 me-auto">
              <div className="fw-bold">{conv.username}</div>
              <small className={conv.userId === selectedUserId ? 'text-light' : 'text-muted'}>
                {conv.lastMessage && conv.lastMessage.length > 40
                  ? conv.lastMessage.substring(0, 40) + '...'
                  : conv.lastMessage}
              </small>
            </div>
            <div className="text-end">
              <small className={conv.userId === selectedUserId ? 'text-light' : 'text-muted'}>
                {formatTime(conv.lastMessageTime)}
              </small>
              {conv.unreadCount > 0 && (
                <div><Badge bg="danger" pill>{conv.unreadCount}</Badge></div>
              )}
            </div>
          </ListGroup.Item>
        ))
      )}
    </ListGroup>
  );
};

export default ConversationList;
