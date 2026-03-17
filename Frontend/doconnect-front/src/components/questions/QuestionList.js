import React, { useState, useEffect } from 'react';
import { Container, Form, InputGroup, Button, Spinner, Alert } from 'react-bootstrap';
import QuestionCard from './QuestionCard';
import questionService from '../../services/questionService';

const QuestionList = () => {
  const [questions, setQuestions] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchQuestions = async (keyword = '') => {
    setLoading(true);
    setError('');
    try {
      const data = keyword
        ? await questionService.searchQuestions(keyword)
        : await questionService.getAllApprovedQuestions();
      setQuestions(data);
    } catch (err) {
      setError('Failed to load questions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchQuestions(searchKeyword);
  };

  const handleClear = () => {
    setSearchKeyword('');
    fetchQuestions();
  };

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Questions</h3>
      </div>

      <Form onSubmit={handleSearch} className="mb-4">
        <InputGroup>
          <Form.Control
            type="text"
            placeholder="Search questions..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
          <Button variant="primary" type="submit">Search</Button>
          {searchKeyword && (
            <Button variant="outline-secondary" onClick={handleClear}>Clear</Button>
          )}
        </InputGroup>
      </Form>

      {error && <Alert variant="danger">{error}</Alert>}

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : questions.length === 0 ? (
        <Alert variant="info">
          {searchKeyword ? 'No questions found matching your search.' : 'No questions yet. Be the first to ask!'}
        </Alert>
      ) : (
        questions.map((question) => (
          <QuestionCard key={question.id} question={question} />
        ))
      )}
    </Container>
  );
};

export default QuestionList;
