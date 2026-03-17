import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Badge, Spinner, Alert, Button } from 'react-bootstrap';
import AnswerCard from '../answers/AnswerCard';
import AnswerForm from '../answers/AnswerForm';
import questionService from '../../services/questionService';

const QuestionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [question, setQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [questionData, answersData] = await Promise.all([
        questionService.getQuestionById(id),
        questionService.getAnswersByQuestionId(id)
      ]);
      setQuestion(questionData);
      setAnswers(answersData);
    } catch (err) {
      setError('Failed to load question. It may not exist or is not approved yet.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  if (error) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">{error}</Alert>
        <Button variant="primary" onClick={() => navigate('/questions')}>Back to Questions</Button>
      </Container>
    );
  }

  return (
    <Container className="mt-4" style={{ maxWidth: '900px' }}>
      <Button variant="outline-secondary" size="sm" className="mb-3" onClick={() => navigate('/questions')}>
        &larr; Back to Questions
      </Button>

      <Card className="mb-4 shadow-sm">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-start">
            <Card.Title className="h4">{question.title}</Card.Title>
            <Badge bg={question.status === 'APPROVED' ? 'success' : 'warning'}>
              {question.status}
            </Badge>
          </div>
          <Card.Text style={{ whiteSpace: 'pre-wrap' }} className="mt-3">
            {question.description}
          </Card.Text>
          <hr />
          <div className="d-flex justify-content-between">
            <small className="text-muted">Asked by <strong>{question.username}</strong></small>
            <small className="text-muted">{formatDate(question.createdAt)}</small>
          </div>
        </Card.Body>
      </Card>

      <h5 className="mb-3">
        {answers.length} {answers.length === 1 ? 'Answer' : 'Answers'}
      </h5>

      {answers.length === 0 ? (
        <Alert variant="light">No approved answers yet. Be the first to answer!</Alert>
      ) : (
        answers.map((answer) => (
          <AnswerCard key={answer.id} answer={answer} />
        ))
      )}

      <AnswerForm questionId={id} onAnswerPosted={fetchData} />
    </Container>
  );
};

export default QuestionDetail;
