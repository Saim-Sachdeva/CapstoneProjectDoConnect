import React, { createContext, useContext, useState, useEffect } from 'react';
import { AUTH_API } from '../services/axiosConfig';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const savedToken = localStorage.getItem('token');
      const savedUser = localStorage.getItem('user');

      if (savedToken && savedUser) {
        try {
          // Validate token and check if user is still active
          const response = await AUTH_API.get('/api/auth/validate', {
            headers: { Authorization: `Bearer ${savedToken}` }
          });
          
          // If response is successful, user is active
          if (response.data && response.data.isActive) {
            setToken(savedToken);
            setUser(JSON.parse(savedUser));
          } else {
            // User is deactivated, logout
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setToken(null);
            setUser(null);
          }
        } catch (err) {
          // Token is invalid or expired, logout
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = async (username, password) => {
    const response = await AUTH_API.post('/api/auth/login', { username, password });
    const data = response.data;

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify({
      userId: data.userId,
      username: data.username,
      role: data.role
    }));

    setToken(data.token);
    setUser({
      userId: data.userId,
      username: data.username,
      role: data.role
    });

    return data;
  };

  const googleLogin = async (googleToken) => {
    const response = await AUTH_API.post('/api/auth/google-login', { token: googleToken });
    const data = response.data;

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify({
      userId: data.userId,
      username: data.username,
      role: data.role
    }));

    setToken(data.token);
    setUser({
      userId: data.userId,
      username: data.username,
      role: data.role
    });

    return data;
  };

  const register = async (registerData) => {
    const response = await AUTH_API.post('/api/auth/register', registerData);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const isAuthenticated = !!token && !!user;
  const isAdmin = user?.role === 'ADMIN';

  const value = {
    user,
    token,
    loading,
    isAuthenticated,
    isAdmin,
    login,
    googleLogin,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
