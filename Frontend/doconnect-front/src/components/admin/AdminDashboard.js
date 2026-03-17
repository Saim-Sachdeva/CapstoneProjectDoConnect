import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import authService from '../../services/authService';
import questionService from '../../services/questionService';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    pendingQuestions: 0,
    pendingAnswers: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [users, pendingQ, pendingA] = await Promise.all([
          authService.getAllUsers(),
          questionService.getPendingQuestions(),
          questionService.getPendingAnswers()
        ]);
        setStats({
          totalUsers: users.length,
          pendingQuestions: pendingQ.length,
          pendingAnswers: pendingA.length
        });
      } catch (err) {
        setError('Failed to load dashboard stats.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <Container className="mt-4">
      <h3 className="mb-4">Admin Dashboard</h3>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="g-4">
        <Col md={4}>
          <Card className="text-center shadow-sm h-100">
            <Card.Body>
              <Card.Title className="display-4 text-primary">{stats.totalUsers}</Card.Title>
              <Card.Text className="text-muted">Total Users</Card.Text>
              <Link to="/admin/users" className="btn btn-outline-primary btn-sm">
                Manage Users
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center shadow-sm h-100">
            <Card.Body>
              <Card.Title className="display-4 text-warning">{stats.pendingQuestions}</Card.Title>
              <Card.Text className="text-muted">Pending Questions</Card.Text>
              <Link to="/admin/questions" className="btn btn-outline-warning btn-sm">
                Review Questions
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center shadow-sm h-100">
            <Card.Body>
              <Card.Title className="display-4 text-info">{stats.pendingAnswers}</Card.Title>
              <Card.Text className="text-muted">Pending Answers</Card.Text>
              <Link to="/admin/questions" className="btn btn-outline-info btn-sm">
                Review Answers
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;
