import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { authAPI } from '../api'

export const useAuthStore = defineStore('auth', () => {
  // Initialize from localStorage with logging
  const storedToken = localStorage.getItem('token')
  const storedUser = localStorage.getItem('user')
  
  console.log('[AuthStore] Initializing from localStorage:', {
    hasToken: !!storedToken,
    tokenLength: storedToken?.length || 0,
    hasUser: !!storedUser,
    timestamp: new Date().toISOString()
  })
  
  const token = ref(storedToken || null)
  const user = ref(storedUser ? JSON.parse(storedUser) : null)
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => {
    const result = !!token.value
    if (!result && storedToken) {
      console.warn('[AuthStore] ⚠️ CRITICAL: Token in storage but not in ref! Syncing...')
      token.value = storedToken
      user.value = storedUser ? JSON.parse(storedUser) : null
    }
    return result
  })

  const login = async (credentials) => {
    loading.value = true
    error.value = null
    try {
      console.log('[AuthStore] 🔐 Attempting login with:', { 
        login: credentials.login,
        passwordLength: credentials.pwd?.length || 0
      })
      
      const response = await authAPI.login(credentials)
      
      console.log('[AuthStore] Login response received:', {
        status: response.status,
        hasData: !!response.data,
        dataKeys: response.data ? Object.keys(response.data) : [],
        tokenLength: response.data?.token?.length || 0
      })
      
      // Extract token from response
      const tokenValue = response.data.token
      
      if (!tokenValue) {
        console.error('[AuthStore] ❌ No token in response:', response.data)
        error.value = 'Invalid login response - no token received'
        return false
      }
      
      // Set both ref and localStorage
      token.value = tokenValue
      user.value = {
        id: response.data.id,
        username: response.data.username,
        email: response.data.email,
        roles: response.data.roles || []
      }
      
      // CRITICAL: Save to localStorage immediately
      localStorage.setItem('token', token.value)
      localStorage.setItem('user', JSON.stringify(user.value))
      
      // Verify token was actually saved
      const verifyToken = localStorage.getItem('token')
      const verifyUser = localStorage.getItem('user')
      
      console.log('[AuthStore] ✅ Login successful, token stored:', {
        tokenInRef: !!token,
        tokenLength: token?.length || 0,
        tokenInStorage: !!verifyToken,
        verifyTokenLength: verifyToken?.length || 0,
        userInStorage: !!verifyUser,
        isAuthenticated: true
      })
      
      return true
    } catch (err) {
      error.value = err.response?.data?.message || err.message || 'Login failed'
      console.error('[AuthStore] ❌ Login failed:', {
        status: err.response?.status,
        message: error.value,
        data: err.response?.data
      })
      return false
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    console.log('[AuthStore] 🔴 LOGOUT CALLED - Stack trace:')
    console.trace('Logout called from:')
    
    token.value = null
    user.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    
    console.log('[AuthStore] ✅ Logout complete - token and user cleared')
  }

  // Watch token changes and keep localStorage in sync
  watch(token, (newToken) => {
    if (newToken) {
      console.log('[AuthStore] 👀 Token changed - syncing to localStorage (length: ' + newToken.length + ')')
      localStorage.setItem('token', newToken)
    } else {
      console.log('[AuthStore] 👀 Token cleared')
      localStorage.removeItem('token')
    }
  })

  // Watch user changes and keep localStorage in sync
  watch(user, (newUser) => {
    if (newUser) {
      console.log('[AuthStore] 👀 User changed - syncing to localStorage')
      localStorage.setItem('user', JSON.stringify(newUser))
    } else {
      console.log('[AuthStore] 👀 User cleared')
      localStorage.removeItem('user')
    }
  })

  return {
    token,
    user,
    loading,
    error,
    isAuthenticated,
    login,
    logout
  }
})
