import api from './api';

const unwrap = (res) => res.data.data;

const winsService = {
  getWins: () => api.get('/wins').then(unwrap),
  createWin: (data) => api.post('/wins', data).then(unwrap),
  getRandomWin: () => api.get('/wins/random').then(unwrap),
  getStats: () => api.get('/wins/stats').then(unwrap),
  getWin: (id) => api.get(`/wins/${id}`).then(unwrap),
  updateWin: (id, data) => api.patch(`/wins/${id}`, data).then(unwrap),
  deleteWin: (id) => api.delete(`/wins/${id}`).then(unwrap),
};

export default winsService;
