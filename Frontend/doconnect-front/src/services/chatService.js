import { INTERACTION_API } from './axiosConfig';

const chatService = {
  sendMessage: async (messageData) => {
    const response = await INTERACTION_API.post('/api/chat/send', messageData);
    return response.data;
  },

  getConversations: async () => {
    const response = await INTERACTION_API.get('/api/chat/conversations');
    return response.data;
  },

  getMessages: async (otherUserId) => {
    const response = await INTERACTION_API.get(`/api/chat/messages/${otherUserId}`);
    return response.data;
  }
};

export default chatService;
