import { authAPI } from '@/api/resources/auth'
import { jwtDecode } from 'jwt-decode'

export const authService = {
  async login(credentials) {
    try {
      const response = await authAPI.login(credentials)
      if (response.data?.token) {
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data))
        return { success: true, data: response.data }
      }
      return { success: false, error: 'No token received' }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },

  logout() {
    authAPI.logout()
  },

  isTokenValid() {
    const token = localStorage.getItem('token')
    if (!token) return false
    
    try {
      const decoded = jwtDecode(token)
      return decoded.exp * 1000 > Date.now()
    } catch {
      return false
    }
  },

  getStoredUser() {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  },

  getStoredToken() {
    return localStorage.getItem('token')
  }
}
