import apiClient from '../client'

export const usersAPI = {
  listUsers: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/users/listUsers', filters, { params: { page, size } }),

  getUser: (userId) =>
    apiClient.get(`/users/${userId}`),

  createUser: (userData) =>
    apiClient.post('/users', userData),

  updateUser: (userId, userData) =>
    apiClient.put(`/users/${userId}`, userData),

  deleteUser: (userId) =>
    apiClient.delete(`/users/${userId}`),

  getCurrentUser: () =>
    apiClient.get('/users/me'),

  getUserRoles: (userId) =>
    apiClient.get(`/users/${userId}/roles`)
}
