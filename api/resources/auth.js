import apiClient from '../client'

export const authAPI = {
  login: (credentials) => 
    apiClient.post('/auth/login', credentials),
    
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  refresh: () =>
    apiClient.post('/auth/refresh'),

  checkAuth: () =>
    apiClient.get('/auth/check')
}
