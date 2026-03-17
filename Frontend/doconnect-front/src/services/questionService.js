import { DISCUSSION_API } from './axiosConfig';

const questionService = {
  getAllApprovedQuestions: async () => {
    const response = await DISCUSSION_API.get('/api/questions');
    return response.data;
  },

  searchQuestions: async (keyword) => {
    const response = await DISCUSSION_API.get(`/api/questions/search?keyword=${encodeURIComponent(keyword)}`);
    return response.data;
  },

  getQuestionById: async (id) => {
    const response = await DISCUSSION_API.get(`/api/questions/${id}`);
    return response.data;
  },

  createQuestion: async (questionData) => {
    const response = await DISCUSSION_API.post('/api/questions', questionData);
    return response.data;
  },

  updateQuestion: async (id, questionData) => {
    const response = await DISCUSSION_API.put(`/api/questions/${id}`, questionData);
    return response.data;
  },

  deleteQuestion: async (id) => {
    const response = await DISCUSSION_API.delete(`/api/questions/${id}`);
    return response.data;
  },

  getPendingQuestions: async () => {
    const response = await DISCUSSION_API.get('/api/questions/pending');
    return response.data;
  },

  approveQuestion: async (id) => {
    const response = await DISCUSSION_API.put(`/api/questions/${id}/approve`);
    return response.data;
  },

  rejectQuestion: async (id) => {
    const response = await DISCUSSION_API.put(`/api/questions/${id}/reject`);
    return response.data;
  },

  // Answers
  getAnswersByQuestionId: async (questionId) => {
    const response = await DISCUSSION_API.get(`/api/questions/${questionId}/answers`);
    return response.data;
  },

  createAnswer: async (questionId, answerData) => {
    const response = await DISCUSSION_API.post(`/api/questions/${questionId}/answers`, answerData);
    return response.data;
  },

  getPendingAnswers: async () => {
    const response = await DISCUSSION_API.get('/api/answers/pending');
    return response.data;
  },

  approveAnswer: async (id) => {
    const response = await DISCUSSION_API.put(`/api/answers/${id}/approve`);
    return response.data;
  },

  rejectAnswer: async (id) => {
    const response = await DISCUSSION_API.put(`/api/answers/${id}/reject`);
    return response.data;
  },

  deleteAnswer: async (id) => {
    const response = await DISCUSSION_API.delete(`/api/answers/${id}`);
    return response.data;
  },

  // Likes
  toggleLike: async (answerId) => {
    const response = await DISCUSSION_API.post(`/api/answers/${answerId}/like`);
    return response.data;
  },

  getLikes: async (answerId) => {
    const response = await DISCUSSION_API.get(`/api/answers/${answerId}/likes`);
    return response.data;
  },

  // Comments
  getComments: async (answerId) => {
    const response = await DISCUSSION_API.get(`/api/answers/${answerId}/comments`);
    return response.data;
  },

  addComment: async (answerId, commentData) => {
    const response = await DISCUSSION_API.post(`/api/answers/${answerId}/comments`, commentData);
    return response.data;
  },

  getPendingComments: async () => {
    const response = await DISCUSSION_API.get('/api/comments/pending');
    return response.data;
  },

  approveComment: async (id) => {
    const response = await DISCUSSION_API.put(`/api/comments/${id}/approve`);
    return response.data;
  },

  rejectComment: async (id) => {
    const response = await DISCUSSION_API.put(`/api/comments/${id}/reject`);
    return response.data;
  },

  deleteComment: async (id) => {
    const response = await DISCUSSION_API.delete(`/api/comments/${id}`);
    return response.data;
  }
};

export default questionService;
