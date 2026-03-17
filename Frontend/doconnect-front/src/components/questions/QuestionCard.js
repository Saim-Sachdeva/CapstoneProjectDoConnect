import React from 'react';
import { Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const QuestionCard = ({ question }) => {
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  };

  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start">
          <div className="flex-grow-1">
            <Card.Title>
              <Link to={`/questions/${question.id}`} className="text-decoration-none">
                {question.title}
              </Link>
            </Card.Title>
            <Card.Text className="text-muted">
              {question.description.length > 200
                ? question.description.substring(0, 200) + '...'
                : question.description}
            </Card.Text>
          </div>
          <Badge bg="info" pill className="ms-3">
            {question.answerCount} {question.answerCount === 1 ? 'answer' : 'answers'}
          </Badge>
        </div>
        <div className="d-flex justify-content-between align-items-center mt-2">
          <small className="text-muted">
            Asked by <strong>{question.username}</strong>
          </small>
          <small className="text-muted">{formatDate(question.createdAt)}</small>
        </div>
      </Card.Body>
    </Card>
  );
};

export default QuestionCard;
