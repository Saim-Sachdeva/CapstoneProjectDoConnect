import { INTERACTION_API } from './axiosConfig';

const notificationService = {
  getNotifications: async () => {
    const response = await INTERACTION_API.get('/api/notifications');
    return response.data;
  },

  markAsRead: async (id) => {
    const response = await INTERACTION_API.put(`/api/notifications/${id}/read`);
    return response.data;
  },

  getUnreadCount: async () => {
    const response = await INTERACTION_API.get('/api/notifications/unread/count');
    return response.data.count;
  }
};

export default notificationService;
