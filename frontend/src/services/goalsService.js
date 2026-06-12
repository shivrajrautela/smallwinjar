import api from './api';

const unwrap = (res) => res.data.data;

const goalsService = {
  getGoals: (status) => {
    const params = status ? { status } : {};
    return api.get('/goals', { params }).then(unwrap);
  },
  createGoal: (data) => api.post('/goals', data).then(unwrap),
  getGoal: (id) => api.get(`/goals/${id}`).then(unwrap),
  updateGoal: (id, data) => api.patch(`/goals/${id}`, data).then(unwrap),
  completeGoal: (id) => api.patch(`/goals/${id}/complete`).then(unwrap),
  deleteGoal: (id) => api.delete(`/goals/${id}`).then(unwrap),
};

export default goalsService;
