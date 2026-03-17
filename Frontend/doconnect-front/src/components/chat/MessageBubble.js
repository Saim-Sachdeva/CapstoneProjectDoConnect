import React from 'react';

const MessageBubble = ({ message, isOwn }) => {
  const formatTime = (dateStr) => {
    return new Date(dateStr).toLocaleTimeString('en-US', {
      hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <div className={`d-flex mb-2 ${isOwn ? 'justify-content-end' : 'justify-content-start'}`}>
      <div
        style={{
          maxWidth: '70%',
          padding: '8px 14px',
          borderRadius: '12px',
          backgroundColor: isOwn ? '#0d6efd' : '#e9ecef',
          color: isOwn ? '#fff' : '#212529',
          wordWrap: 'break-word'
        }}
      >
        <div>{message.content}</div>
        <div style={{ fontSize: '0.7rem', opacity: 0.7, textAlign: 'right', marginTop: '2px' }}>
          {formatTime(message.createdAt)}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
