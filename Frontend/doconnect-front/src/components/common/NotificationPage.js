import React, { useState, useEffect } from 'react';
import { Container, ListGroup, Badge, Spinner, Alert, Button } from 'react-bootstrap';
import notificationService from '../../services/notificationService';

const NotificationPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const data = await notificationService.getNotifications();
        setNotifications(data);
      } catch (err) {
        setError('Failed to load notifications.');
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, []);

  const handleMarkAsRead = async (id) => {
    try {
      await notificationService.markAsRead(id);
      setNotifications(notifications.map(n =>
        n.id === id ? { ...n, isRead: true } : n
      ));
    } catch (err) {
      // silently fail
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  const getTypeBadge = (type) => {
    const colors = {
      NEW_QUESTION: 'primary',
      NEW_ANSWER: 'info',
      QUESTION_APPROVED: 'success',
      QUESTION_REJECTED: 'danger',
      ANSWER_APPROVED: 'success',
      ANSWER_REJECTED: 'danger',
      CHAT_MESSAGE: 'secondary',
      COMMENT_ADDED: 'warning',
      COMMENT_APPROVED: 'success',
      COMMENT_REJECTED: 'danger',
      ANSWER_LIKED: 'warning'
    };
    return colors[type] || 'secondary';
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <Container className="mt-4" style={{ maxWidth: '800px' }}>
      <h3 className="mb-4">Notifications</h3>

      {error && <Alert variant="danger">{error}</Alert>}

      {notifications.length === 0 ? (
        <Alert variant="light">No notifications yet.</Alert>
      ) : (
        <ListGroup>
          {notifications.map((notification) => (
            <ListGroup.Item
              key={notification.id}
              className={`d-flex justify-content-between align-items-start ${!notification.isRead ? 'bg-light border-left-danger' : ''}`}
              style={{ borderLeft: !notification.isRead ? '4px solid #dc3545' : 'none' }}
            >
              <div className="d-flex align-items-start gap-2" style={{ flex: 1 }}>
                {!notification.isRead && (
                  <span 
                    style={{
                      width: '10px',
                      height: '10px',
                      backgroundColor: '#dc3545',
                      borderRadius: '50%',
                      marginTop: '6px',
                      flexShrink: 0
                    }}
                  ></span>
                )}
                <div className="ms-2" style={{ flex: 1 }}>
                  <div className="d-flex align-items-center gap-2">
                    <strong>{notification.title}</strong>
                    <Badge bg={getTypeBadge(notification.type)} pill>
                      {notification.type.replace(/_/g, ' ')}
                    </Badge>
                  </div>
                  <p className="mb-1 small">{notification.message}</p>
                  <small className="text-muted">{formatDate(notification.createdAt)}</small>
                </div>
              </div>
              {!notification.isRead && (
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => handleMarkAsRead(notification.id)}
                  className="ms-2"
                >
                  Mark Read
                </Button>
              )}
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </Container>
  );
};

export default NotificationPage;
