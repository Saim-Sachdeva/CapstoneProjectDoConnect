import { AUTH_API } from './axiosConfig';

const authService = {
  getProfile: async () => {
    const response = await AUTH_API.get('/api/auth/profile');
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await AUTH_API.put('/api/auth/profile', profileData);
    return response.data;
  },

  getAllUsers: async () => {
    const response = await AUTH_API.get('/api/auth/users');
    return response.data;
  },

  getUserById: async (id) => {
    const response = await AUTH_API.get(`/api/auth/users/${id}`);
    return response.data;
  },

  activateUser: async (id) => {
    const response = await AUTH_API.put(`/api/auth/users/${id}/activate`);
    return response.data;
  },

  deactivateUser: async (id) => {
    const response = await AUTH_API.put(`/api/auth/users/${id}/deactivate`);
    return response.data;
  }
};

export default authService;
