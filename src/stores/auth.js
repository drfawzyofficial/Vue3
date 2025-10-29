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
      
      setToken(response.data.data.token)
      setUser(response.data.data.user)
      
      return { success: true, data: response.data.data }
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
      
      setToken(response.data.data.token)
      setUser(response.data.data.user)
      
      return { success: true, data: response.data.data }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Signup failed'
      }
    } finally {
      isLoading.value = false
    }
  }

  async function fetchCurrentUser() {
    try {
      const response = await api.get('/auth/me')
      setUser(response.data.data.user)
      return { success: true }
    } catch (error) {
      logout()
      return { success: false }
    }
  }

  async function updateProfile(data) {
    try {
      const response = await api.put('/auth/profile', data)
      setUser(response.data.data.user)
      return { success: true, data: response.data }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Update failed'
      }
    }
  }

  async function changePassword(currentPassword, newPassword) {
    try {
      isLoading.value = true
      const response = await api.put('/auth/change-password', {
        currentPassword,
        newPassword
      })
      
      // Check if response indicates success
      if (response.status >= 200 && response.status < 300) {
        return { success: true, data: response.data }
      } else {
        // Handle error response
        const errorMessage = response.data?.message || response.data?.error || 'Failed to change password'
        return { success: false, error: errorMessage }
      }
    } catch (error) {
      // Handle network errors or other exceptions
      return {
        success: false,
        error: error.message || 'Failed to change password'
      }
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
      
      // Check if response indicates success
      if (response.status >= 200 && response.status < 300) {
        // Refresh user data to get the updated avatar
        await fetchCurrentUser()
        return { success: true, data: response.data }
      } else {
        // Handle error response
        const errorMessage = response.data?.message || response.data?.error || 'Failed to upload avatar'
        return { success: false, error: errorMessage }
      }
    } catch (error) {
      // Handle network errors or other exceptions
      return {
        success: false,
        error: error.message || 'Failed to upload avatar'
      }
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
      
      // Check if response indicates success
      if (response.status >= 200 && response.status < 300) {
        // Clear local storage and state
        setToken(null)
        setUser(null)
        return { success: true, data: response.data }
      } else {
        // Handle error response
        const errorMessage = response.data?.message || response.data?.error || 'Failed to delete account'
        return { success: false, error: errorMessage }
      }
    } catch (error) {
      // Handle network errors or other exceptions
      return {
        success: false,
        error: error.message || 'Failed to delete account'
      }
    } finally {
      isLoading.value = false
    }
  }

  async function sendEmailVerification() {
    try {
      isLoading.value = true
      const response = await api.post('/auth/send-email-verification')
      return { success: response.status >= 200 && response.status < 300, data: response.data, error: response.data?.message }
    } catch (error) {
      return { success: false, error: error.message || 'Failed to send verification code' }
    } finally {
      isLoading.value = false
    }
  }

  async function verifyEmail(code) {
    try {
      isLoading.value = true
      const response = await api.post('/auth/verify-email',{ code })
      if (response.status >= 200 && response.status < 300) {
        await fetchCurrentUser()
        return { success: true, data: response.data }
      }
      return { success: false, error: response.data?.message || 'Verification failed' }
    } catch (error) {
      return { success: false, error: error.message || 'Verification failed' }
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

