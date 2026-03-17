import React, { useState } from 'react';
import { Form, Button, Alert, Spinner } from 'react-bootstrap';
import questionService from '../../services/questionService';

const AnswerForm = ({ questionId, onAnswerPosted }) => {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await questionService.createAnswer(questionId, { content });
      setContent('');
      setSuccess('Answer posted! It will be visible after admin approval.');
      if (onAnswerPosted) onAnswerPosted();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post answer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4">
      <h5>Your Answer</h5>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Control
            as="textarea"
            rows={4}
            placeholder="Write your answer here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </Form.Group>
        <Button variant="primary" type="submit" disabled={loading}>
          {loading ? <Spinner animation="border" size="sm" /> : 'Post Answer'}
        </Button>
      </Form>
    </div>
  );
};

export default AnswerForm;
