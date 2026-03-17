import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar as BsNavbar, Nav, Container, NavDropdown, Badge } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';

const AppNavbar = ({ unreadCount }) => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <BsNavbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <BsNavbar.Brand as={Link} to="/questions">DoConnect</BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="main-navbar" />
        <BsNavbar.Collapse id="main-navbar">
          {isAuthenticated && (
            <>
              <Nav className="me-auto">
                <Nav.Link as={Link} to="/questions">Questions</Nav.Link>
                <Nav.Link as={Link} to="/ask">Ask Question</Nav.Link>
                <Nav.Link as={Link} to="/chat">Chat</Nav.Link>
                {isAdmin && (
                  <NavDropdown title="Admin" id="admin-dropdown">
                    <NavDropdown.Item as={Link} to="/admin">Dashboard</NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/admin/users">User Management</NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/admin/questions">Content Moderation</NavDropdown.Item>
                  </NavDropdown>
                )}
              </Nav>
              <Nav>
                <Nav.Link as={Link} to="/notifications" className="position-relative">
                  Notifications
                  {unreadCount > 0 && (
                    <>
                      <span 
                        className="position-absolute"
                        style={{
                          top: '8px',
                          right: '8px',
                          width: '10px',
                          height: '10px',
                          backgroundColor: '#dc3545',
                          borderRadius: '50%',
                          display: 'inline-block'
                        }}
                      ></span>
                      <Badge bg="danger" pill className="ms-1">{unreadCount}</Badge>
                    </>
                  )}
                </Nav.Link>
                <NavDropdown title={user?.username} id="user-dropdown" align="end">
                  <NavDropdown.Item as={Link} to="/profile">Profile</NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
                </NavDropdown>
              </Nav>
            </>
          )}
          {!isAuthenticated && (
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/login">Login</Nav.Link>
              <Nav.Link as={Link} to="/register">Register</Nav.Link>
            </Nav>
          )}
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default AppNavbar;
