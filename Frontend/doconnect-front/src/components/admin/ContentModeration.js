import React, { useState, useEffect } from 'react';
import { Container, Card, Button, Spinner, Alert, Tabs, Tab, Badge } from 'react-bootstrap';
import questionService from '../../services/questionService';

const ContentModeration = () => {
  const [pendingQuestions, setPendingQuestions] = useState([]);
  const [pendingAnswers, setPendingAnswers] = useState([]);
  const [pendingComments, setPendingComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState('');

  const fetchPending = async () => {
    setLoading(true);
    setError('');
    try {
      const [questions, answers, comments] = await Promise.all([
        questionService.getPendingQuestions(),
        questionService.getPendingAnswers(),
        questionService.getPendingComments()
      ]);
      setPendingQuestions(questions);
      setPendingAnswers(answers);
      setPendingComments(comments);
    } catch (err) {
      setError('Failed to load pending content.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const handleQuestionAction = async (id, action) => {
    try {
      if (action === 'approve') {
        await questionService.approveQuestion(id);
        setActionMessage('Question approved successfully');
      } else {
        await questionService.rejectQuestion(id);
        setActionMessage('Question rejected');
      }
      setPendingQuestions(pendingQuestions.filter(q => q.id !== id));
    } catch (err) {
      setError('Action failed. Please try again.');
    }
  };

  const handleAnswerAction = async (id, action) => {
    try {
      if (action === 'approve') {
        await questionService.approveAnswer(id);
        setActionMessage('Answer approved successfully');
      } else {
        await questionService.rejectAnswer(id);
        setActionMessage('Answer rejected');
      }
      setPendingAnswers(pendingAnswers.filter(a => a.id !== id));
    } catch (err) {
      setError('Action failed. Please try again.');
    }
  };

  const handleCommentAction = async (id, action) => {
    try {
      if (action === 'approve') {
        await questionService.approveComment(id);
        setActionMessage('Comment approved successfully');
      } else {
        await questionService.rejectComment(id);
        setActionMessage('Comment rejected');
      }
      setPendingComments(pendingComments.filter(c => c.id !== id));
    } catch (err) {
      setError('Action failed. Please try again.');
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <Container className="mt-4">
      <h3 className="mb-4">Content Moderation</h3>

      {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
      {actionMessage && <Alert variant="success" onClose={() => setActionMessage('')} dismissible>{actionMessage}</Alert>}

      <Tabs defaultActiveKey="questions" className="mb-3">
        <Tab eventKey="questions" title={
          <>Pending Questions <Badge bg="warning">{pendingQuestions.length}</Badge></>
        }>
          {pendingQuestions.length === 0 ? (
            <Alert variant="light">No pending questions.</Alert>
          ) : (
            pendingQuestions.map((question) => (
              <Card key={question.id} className="mb-3">
                <Card.Body>
                  <Card.Title>{question.title}</Card.Title>
                  <Card.Text>{question.description}</Card.Text>
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      By <strong>{question.username}</strong> on {formatDate(question.createdAt)}
                    </small>
                    <div className="d-flex gap-2">
                      <Button variant="success" size="sm" onClick={() => handleQuestionAction(question.id, 'approve')}>
                        Approve
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleQuestionAction(question.id, 'reject')}>
                        Reject
                      </Button>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            ))
          )}
        </Tab>

        <Tab eventKey="answers" title={
          <>Pending Answers <Badge bg="warning">{pendingAnswers.length}</Badge></>
        }>
          {pendingAnswers.length === 0 ? (
            <Alert variant="light">No pending answers.</Alert>
          ) : (
            pendingAnswers.map((answer) => (
              <Card key={answer.id} className="mb-3">
                <Card.Body>
                  <Card.Subtitle className="text-muted mb-2">
                    Answer to Question #{answer.questionId}
                  </Card.Subtitle>
                  <Card.Text>{answer.content}</Card.Text>
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      By <strong>{answer.username}</strong> on {formatDate(answer.createdAt)}
                    </small>
                    <div className="d-flex gap-2">
                      <Button variant="success" size="sm" onClick={() => handleAnswerAction(answer.id, 'approve')}>
                        Approve
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleAnswerAction(answer.id, 'reject')}>
                        Reject
                      </Button>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            ))
          )}
        </Tab>

        <Tab eventKey="comments" title={
          <>Pending Comments <Badge bg="warning">{pendingComments.length}</Badge></>
        }>
          {pendingComments.length === 0 ? (
            <Alert variant="light">No pending comments.</Alert>
          ) : (
            pendingComments.map((comment) => (
              <Card key={comment.id} className="mb-3">
                <Card.Body>
                  <Card.Subtitle className="text-muted mb-2">
                    Comment on Answer #{comment.answerId}
                  </Card.Subtitle>
                  <Card.Text>{comment.content}</Card.Text>
                  <div className="d-flex justify-content-between align-items-center">
                    <small className="text-muted">
                      By <strong>{comment.username}</strong> on {formatDate(comment.createdAt)}
                    </small>
                    <div className="d-flex gap-2">
                      <Button variant="success" size="sm" onClick={() => handleCommentAction(comment.id, 'approve')}>
                        Approve
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleCommentAction(comment.id, 'reject')}>
                        Reject
                      </Button>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            ))
          )}
        </Tab>
      </Tabs>
    </Container>
  );
};

export default ContentModeration;
