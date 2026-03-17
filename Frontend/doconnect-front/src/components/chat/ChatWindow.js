import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Container, Row, Col, Card, Form, Button, InputGroup, Alert, Spinner } from 'react-bootstrap';
import ConversationList from './ConversationList';
import MessageBubble from './MessageBubble';
import chatService from '../../services/chatService';
import authService from '../../services/authService';
import { useAuth } from '../../context/AuthContext';

const ChatWindow = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sendingMessage, setSendingMessage] = useState(false);
  const [allUsers, setAllUsers] = useState([]);
  const [showNewChat, setShowNewChat] = useState(false);
  const [newChatUserId, setNewChatUserId] = useState('');
  const messagesEndRef = useRef(null);

  const fetchConversations = useCallback(async () => {
    try {
      const data = await chatService.getConversations();
      setConversations(data);
    } catch (err) {
      // silently fail
    }
  }, []);

  const fetchMessages = useCallback(async () => {
    if (!selectedUser) return;
    try {
      const data = await chatService.getMessages(selectedUser.userId);
      setMessages(data);
    } catch (err) {
      // silently fail
    }
  }, [selectedUser]);

  useEffect(() => {
    const init = async () => {
      await fetchConversations();
      setLoading(false);
    };
    init();
  }, [fetchConversations]);

  useEffect(() => {
    if (selectedUser) {
      fetchMessages();
      const interval = setInterval(fetchMessages, 5000);
      return () => clearInterval(interval);
    }
  }, [selectedUser, fetchMessages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSelectConversation = (conv) => {
    setSelectedUser({ userId: conv.userId, username: conv.username });
    setShowNewChat(false);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedUser) return;

    setSendingMessage(true);
    try {
      await chatService.sendMessage({
        receiverId: selectedUser.userId,
        receiverUsername: selectedUser.username,
        content: newMessage
      });
      setNewMessage('');
      await fetchMessages();
      await fetchConversations();
    } catch (err) {
      // silently fail
    } finally {
      setSendingMessage(false);
    }
  };

  const handleStartNewChat = async () => {
    try {
      const users = await authService.getAllUsers();
      
      // Filter out current user and any users already in conversations
      const conversationUserIds = conversations.map(c => c.userId);
      const availableUsers = users.filter(u => 
        u.username !== user.username && !conversationUserIds.includes(u.id)
      );
      
      setAllUsers(availableUsers);
      setShowNewChat(true);
    } catch (err) {
      setAllUsers([]);
      setShowNewChat(true);
    }
  };

  const handleSelectNewUser = () => {
    const selected = allUsers.find(u => u.id === parseInt(newChatUserId));
    if (selected) {
      setSelectedUser({ userId: selected.id, username: selected.username });
      setShowNewChat(false);
      setNewChatUserId('');
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <Container className="mt-4" style={{ maxWidth: '1000px' }}>
      <h3 className="mb-3">Chat</h3>
      <Row style={{ height: '70vh' }}>
        <Col md={4} className="h-100">
          <Card className="h-100">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <strong>Conversations</strong>
              <Button variant="outline-primary" size="sm" onClick={handleStartNewChat}>
                New
              </Button>
            </Card.Header>
            <div style={{ overflowY: 'auto', flex: 1 }}>
              <ConversationList
                conversations={conversations}
                selectedUserId={selectedUser?.userId}
                onSelect={handleSelectConversation}
              />
            </div>
          </Card>
        </Col>

        <Col md={8} className="h-100">
          <Card className="h-100 d-flex flex-column">
            {showNewChat ? (
              <Card.Body>
                <h5>Start New Conversation</h5>
                {allUsers.length === 0 ? (
                  <Alert variant="info">No other users available.</Alert>
                ) : (
                  <InputGroup className="mt-3">
                    <Form.Select value={newChatUserId} onChange={(e) => setNewChatUserId(e.target.value)}>
                      <option value="">Select a user...</option>
                      {allUsers.map(u => (
                        <option key={u.id} value={u.id}>{u.username} ({u.firstName} {u.lastName})</option>
                      ))}
                    </Form.Select>
                    <Button variant="primary" onClick={handleSelectNewUser} disabled={!newChatUserId}>
                      Start Chat
                    </Button>
                  </InputGroup>
                )}
              </Card.Body>
            ) : !selectedUser ? (
              <Card.Body className="d-flex justify-content-center align-items-center text-muted">
                Select a conversation or start a new one
              </Card.Body>
            ) : (
              <>
                <Card.Header>
                  <strong>{selectedUser.username}</strong>
                </Card.Header>
                <Card.Body style={{ overflowY: 'auto', flex: 1 }}>
                  {messages.length === 0 ? (
                    <div className="text-center text-muted py-4">No messages yet. Say hello!</div>
                  ) : (
                    messages.map((msg) => (
                      <MessageBubble
                        key={msg.id}
                        message={msg}
                        isOwn={msg.senderId === user.userId}
                      />
                    ))
                  )}
                  <div ref={messagesEndRef} />
                </Card.Body>
                <Card.Footer>
                  <Form onSubmit={handleSendMessage}>
                    <InputGroup>
                      <Form.Control
                        type="text"
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        disabled={sendingMessage}
                      />
                      <Button variant="primary" type="submit" disabled={sendingMessage || !newMessage.trim()}>
                        Send
                      </Button>
                    </InputGroup>
                  </Form>
                </Card.Footer>
              </>
            )}
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ChatWindow;
