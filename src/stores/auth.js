import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || null)
  const isLoading = ref(false)

  const isAuthenticated = computed(() => !!token.value)

  function setToken(newToken) {
    token.value = newToken
    if (newToken) {
      localStorage.setItem('token', newToken)
    } else {
      localStorage.removeItem('token')
    }
  }

  function setUser(userData) {
    user.value = userData
  }

  async function login(emailOrPhone, password) {
    try {
      isLoading.value = true
      const payload = { 
        emailOrPhone, 
        password 
      }
      
      const response = await api.post('/auth/login', payload)
      // Success path: 2xx
      if (response.status === 200) {
        setToken(response.data.data.token)
        setUser(response.data.data.user)
        return { success: true, data: response.data.data }
      }

      // Non-2xx but no exception thrown (defensive)
      return {
        success: false,
        error: response.data?.message || 'Login failed'
      }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Login failed'
      }
    } finally {
      isLoading.value = false
    }
  }

  async function signup(fullname, email, phone, password, confirmPassword) {
    try {
      isLoading.value = true
      const payload = { 
        fullname, 
        email,
        phone,
        password,
        password_conf: confirmPassword 
      }
      
      const response = await api.post('/auth/signup', payload)
      
      // Success path: 2xx
      if (response.status === 201) {
        setToken(response.data.data.token)
        setUser(response.data.data.user)
        return { success: true, data: response.data.data }
      }

      // Non-2xx but no exception thrown (defensive)
      return {
        success: false,
        error: response.data?.message || 'Signup failed'
      }
    } catch (error) {
      return { success: false, error: error.response?.data?.message || 'Signup failed' }
    } finally {
      isLoading.value = false
    }
  }

  async function fetchCurrentUser() {
    try {
      const response = await api.get('/auth/me')
      if (response.status === 200) {
        setUser(response.data.data.user)
        return { success: true, data: response.data }
      }
      return { success: false, error: response.data?.message || 'Failed to fetch user' }
    } catch (error) {
      logout()
      return { success: false, error: error.response?.data?.message || 'Failed to fetch user' }
    }
  }

  async function updateProfile(data) {
    try {
      const response = await api.put('/auth/profile', data)
      if (response.status === 200) {
        setUser(response.data.data.user)
        return { success: true, data: response.data }
      }
      return { success: false, error: response.data?.message || 'Update failed' }
    } catch (error) {
      return { success: false, error: error.response?.data?.message || 'Update failed' }
    }
  }

  async function changePassword(currentPassword, newPassword) {
    try {
      isLoading.value = true
      const response = await api.put('/auth/change-password', {
        currentPassword,
        newPassword
      })

      if (response.status === 200) {
        return { success: true, data: response.data }
      }
      return { success: false, error: response.data?.message || 'Failed to change password' }
    } catch (error) {
      return { success: false, error: error.response?.data?.message || error.message || 'Failed to change password' }
    } finally {
      isLoading.value = false
    }
  }

  async function uploadAvatar(file) {
    try {
      isLoading.value = true
      const formData = new FormData()
      formData.append('avatar', file)
      
      const response = await api.upload('/auth/avatar', formData)

      if (response.status === 200) {
        await fetchCurrentUser()
        return { success: true, data: response.data }
      }
      return { success: false, error: response.data?.message || 'Failed to upload avatar' }
    } catch (error) {
      return { success: false, error: error.response?.data?.message || error.message || 'Failed to upload avatar' }
    } finally {
      isLoading.value = false
    }
  }

  async function logout() {
    try {
      await api.post('/auth/logout')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setToken(null)
      setUser(null)
    }
  }

  async function deleteAccount() {
    try {
      isLoading.value = true
      const response = await api.delete('/auth/account')

      if (response.status === 200) {
        setToken(null)
        setUser(null)
        return { success: true, data: response.data }
      }
      return { success: false, error: response.data?.message || 'Failed to delete account' }
    } catch (error) {
      return { success: false, error: error.response?.data?.message || error.message || 'Failed to delete account' }
    } finally {
      isLoading.value = false
    }
  }

  async function sendEmailVerification() {
    try {
      isLoading.value = true
      const response = await api.post('/auth/send-email-verification')
      if (response.status === 200) {
        return { success: true, data: response.data }
      }
      return { success: false, error: response.data?.message || 'Failed to send verification code' }
    } catch (error) {
      return { success: false, error: error.response?.data?.message || error.message || 'Failed to send verification code' }
    } finally {
      isLoading.value = false
    }
  }

  async function verifyEmail(code) {
    try {
      isLoading.value = true
      const response = await api.post('/auth/verify-email',{ code })
      if (response.status === 200) {
        await fetchCurrentUser()
        return { success: true, data: response.data }
      }
      return { success: false, error: response.data?.message || 'Verification failed' }
    } catch (error) {
      return { success: false, error: error.response?.data?.message || error.message || 'Verification failed' }
    } finally {
      isLoading.value = false
    }
  }

  // Initialize: fetch user if token exists
  async function init() {
    if (token.value && !user.value) {
      await fetchCurrentUser()
    }
  }

  return {
    user,
    token,
    isLoading,
    isAuthenticated,
    login,
    signup,
    logout,
    fetchCurrentUser,
    updateProfile,
    changePassword,
    uploadAvatar,
    sendEmailVerification,
    verifyEmail,
    deleteAccount,
    init,
    setToken,
    setUser
  }
})

