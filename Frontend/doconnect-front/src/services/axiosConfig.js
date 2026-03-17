import axios from 'axios';

const AUTH_API = axios.create({ baseURL: 'http://localhost:8081' });
const DISCUSSION_API = axios.create({ baseURL: 'http://localhost:8082' });
const INTERACTION_API = axios.create({ baseURL: 'http://localhost:8083' });

const setupInterceptors = (instance) => {
  instance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response && error.response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );
};

setupInterceptors(AUTH_API);
setupInterceptors(DISCUSSION_API);
setupInterceptors(INTERACTION_API);

export { AUTH_API, DISCUSSION_API, INTERACTION_API };
