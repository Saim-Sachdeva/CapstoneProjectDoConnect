import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-3 mt-auto">
      <Container className="text-center">
        <small>DoConnect &copy; {new Date().getFullYear()} - Discussion Platform</small>
      </Container>
    </footer>
  );
};

export default Footer;
