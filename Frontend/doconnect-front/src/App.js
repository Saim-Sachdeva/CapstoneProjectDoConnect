import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AuthProvider, useAuth } from './context/AuthContext';
import AppNavbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';
import AdminRoute from './components/common/AdminRoute';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import QuestionList from './components/questions/QuestionList';
import QuestionDetail from './components/questions/QuestionDetail';
import AskQuestion from './components/questions/AskQuestion';
import ChatWindow from './components/chat/ChatWindow';
import NotificationPage from './components/common/NotificationPage';
import UserProfile from './components/profile/UserProfile';
import AdminDashboard from './components/admin/AdminDashboard';
import UserManagement from './components/admin/UserManagement';
import ContentModeration from './components/admin/ContentModeration';
import { INTERACTION_API, AUTH_API } from './services/axiosConfig';
import 'bootstrap/dist/css/bootstrap.min.css';

const AppContent = () => {
  const { isAuthenticated, logout } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchUnreadCount = useCallback(async () => {
    try {
      const response = await INTERACTION_API.get('/api/notifications/unread/count');
      setUnreadCount(response.data.count);
    } catch (err) {
      // silently fail
    }
  }, []);

  // Periodic validation to check if user is still active
  const validateUserStatus = useCallback(async () => {
    try {
      const response = await AUTH_API.get('/api/auth/validate');
      if (!response.data || !response.data.isActive) {
        // User is deactivated, logout
        logout();
      }
    } catch (err) {
      // Token invalid or expired, logout
      logout();
    }
  }, [logout]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchUnreadCount();
      const interval = setInterval(fetchUnreadCount, 30000);
      return () => clearInterval(interval);
    }
  }, [isAuthenticated, fetchUnreadCount]);

  // Validate user status every 60 seconds when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const validationInterval = setInterval(validateUserStatus, 60000);
      return () => clearInterval(validationInterval);
    }
  }, [isAuthenticated, validateUserStatus]);

  return (
    <div className="d-flex flex-column min-vh-100">
      <AppNavbar unreadCount={unreadCount} />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />

          <Route path="/questions" element={
            <ProtectedRoute><QuestionList /></ProtectedRoute>
          } />
          <Route path="/questions/:id" element={
            <ProtectedRoute><QuestionDetail /></ProtectedRoute>
          } />
          <Route path="/ask" element={
            <ProtectedRoute><AskQuestion /></ProtectedRoute>
          } />
          <Route path="/chat" element={
            <ProtectedRoute><ChatWindow /></ProtectedRoute>
          } />
          <Route path="/notifications" element={
            <ProtectedRoute><NotificationPage /></ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute><UserProfile /></ProtectedRoute>
          } />

          <Route path="/admin" element={
            <AdminRoute><AdminDashboard /></AdminRoute>
          } />
          <Route path="/admin/users" element={
            <AdminRoute><UserManagement /></AdminRoute>
          } />
          <Route path="/admin/questions" element={
            <AdminRoute><ContentModeration /></AdminRoute>
          } />

          <Route path="/" element={<Navigate to="/questions" replace />} />
          <Route path="*" element={<Navigate to="/questions" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  const GOOGLE_CLIENT_ID = '499615731469-7qdsplgl2stip38dnn66mcasipt5m919.apps.googleusercontent.com';
  
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <Router>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </Router>
    </GoogleOAuthProvider>
  );
}

export default App;
