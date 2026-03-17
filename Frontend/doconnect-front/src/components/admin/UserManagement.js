import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Spinner, Alert, Badge } from 'react-bootstrap';
import authService from '../../services/authService';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await authService.getAllUsers();
        setUsers(data);
      } catch (err) {
        setError('Failed to load users.');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleToggleActive = async (userId, isActive) => {
    try {
      if (isActive) {
        await authService.deactivateUser(userId);
        setActionMessage('User deactivated successfully');
      } else {
        await authService.activateUser(userId);
        setActionMessage('User activated successfully');
      }
      setUsers(users.map(u =>
        u.id === userId ? { ...u, isActive: !isActive } : u
      ));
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
      <h3 className="mb-4">User Management</h3>

      {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
      {actionMessage && <Alert variant="success" onClose={() => setActionMessage('')} dismissible>{actionMessage}</Alert>}

      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Name</th>
            <th>Role</th>
            <th>Status</th>
            <th>Joined</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.firstName} {u.lastName}</td>
              <td><Badge bg={u.role === 'ADMIN' ? 'danger' : 'primary'}>{u.role}</Badge></td>
              <td>
                <Badge bg={u.isActive ? 'success' : 'secondary'}>
                  {u.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </td>
              <td>{formatDate(u.createdAt)}</td>
              <td>
                <Button
                  variant={u.isActive ? 'outline-danger' : 'outline-success'}
                  size="sm"
                  onClick={() => handleToggleActive(u.id, u.isActive)}
                >
                  {u.isActive ? 'Deactivate' : 'Activate'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default UserManagement;
