import React, { useState, useEffect } from 'react';
import { Container, Card, Form, Button, Alert, Spinner, Row, Col } from 'react-bootstrap';
import authService from '../../services/authService';

const UserProfile = () => {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await authService.getProfile();
        setProfile(data);
        setFormData({
          firstName: data.firstName || '',
          lastName: data.lastName || '',
          email: data.email || ''
        });
      } catch (err) {
        setError('Failed to load profile.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      const updated = await authService.updateProfile(formData);
      setProfile(updated);
      setSuccess('Profile updated successfully!');
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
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
    <Container className="mt-4" style={{ maxWidth: '600px' }}>
      <Card>
        <Card.Body>
          <h3 className="mb-4">My Profile</h3>

          {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
          {success && <Alert variant="success" onClose={() => setSuccess('')} dismissible>{success}</Alert>}

          {!editing ? (
            <>
              <Row className="mb-3">
                <Col sm={4} className="text-muted">Username</Col>
                <Col sm={8}><strong>{profile.username}</strong></Col>
              </Row>
              <Row className="mb-3">
                <Col sm={4} className="text-muted">Email</Col>
                <Col sm={8}>{profile.email}</Col>
              </Row>
              <Row className="mb-3">
                <Col sm={4} className="text-muted">First Name</Col>
                <Col sm={8}>{profile.firstName || '-'}</Col>
              </Row>
              <Row className="mb-3">
                <Col sm={4} className="text-muted">Last Name</Col>
                <Col sm={8}>{profile.lastName || '-'}</Col>
              </Row>
              <Row className="mb-3">
                <Col sm={4} className="text-muted">Role</Col>
                <Col sm={8}>{profile.role}</Col>
              </Row>
              <Row className="mb-3">
                <Col sm={4} className="text-muted">Member Since</Col>
                <Col sm={8}>{formatDate(profile.createdAt)}</Col>
              </Row>
              <Button variant="primary" onClick={() => setEditing(true)}>Edit Profile</Button>
            </>
          ) : (
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Username</Form.Label>
                <Form.Control type="text" value={profile.username} disabled />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>First Name</Form.Label>
                <Form.Control
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Last Name</Form.Label>
                <Form.Control
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </Form.Group>
              <div className="d-flex gap-2">
                <Button variant="primary" type="submit" disabled={saving}>
                  {saving ? <Spinner animation="border" size="sm" /> : 'Save Changes'}
                </Button>
                <Button variant="outline-secondary" onClick={() => { setEditing(false); setError(''); setSuccess(''); }}>
                  Cancel
                </Button>
              </div>
            </Form>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default UserProfile;
