import api from './api';

const unwrap = (res) => res.data.data;

const authService = {
  register: (data) => api.post('/auth/register', data).then(unwrap),
  login: (data) => api.post('/auth/login', data).then(unwrap),
  logout: () => api.post('/auth/logout').then(unwrap),
  getMe: () => api.get('/auth/me').then(unwrap),
  updateMe: (data) => api.patch('/auth/me', data).then(unwrap),
};

export default authService;
