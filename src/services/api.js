const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

// Helper function to handle fetch with timeout
async function fetchWithTimeout(url, options = {}, timeout = 10000) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    })
    clearTimeout(timeoutId)
    return response
  } catch (error) {
    clearTimeout(timeoutId)
    throw error
  }
}

// Helper function to get auth token
function getAuthToken() {
  return localStorage.getItem('token')
}

// Helper function to handle response
async function handleResponse(response) {
  // Handle 401 unauthorized
  if (response.status === 401 || response.status === 500) {
    localStorage.removeItem('token')
    window.location.href = '/login'
    return Promise.reject(new Error('Unauthorized'))
  }

  // Parse JSON
  let data
  const contentType = response.headers.get('content-type')
  if (contentType && contentType.includes('application/json')) {
    data = await response.json()
  } else {
    data = await response.text()
  }

  // Return response-like object for compatibility
  return {
    data,
    status: response.status,
    statusText: response.statusText,
    headers: response.headers
  }
}

// API object with methods similar to axios
const api = {
  async get(url, config = {}) {
    const token = getAuthToken()
    const headers = {
      'Content-Type': 'application/json',
      ...config.headers
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    const response = await fetchWithTimeout(`${baseURL}${url}`, {
      method: 'GET',
      headers
    })

    return handleResponse(response)
  },

  async post(url, data, config = {}) {
    const token = getAuthToken()
    const headers = {
      'Content-Type': 'application/json',
      ...config.headers
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    const response = await fetchWithTimeout(`${baseURL}${url}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data)
    })

    return handleResponse(response)
  },

  async put(url, data, config = {}) {
    const token = getAuthToken()
    const headers = {
      'Content-Type': 'application/json',
      ...config.headers
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    const response = await fetchWithTimeout(`${baseURL}${url}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data)
    })

    return handleResponse(response)
  },

  async delete(url, config = {}) {
    const token = getAuthToken()
    const headers = {
      'Content-Type': 'application/json',
      ...config.headers
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    const response = await fetchWithTimeout(`${baseURL}${url}`, {
      method: 'DELETE',
      headers
    })

    return handleResponse(response)
  },

  // For file uploads with FormData
  async upload(url, formData, config = {}) {
    const token = getAuthToken()
    const headers = {
      ...config.headers
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    // Don't set Content-Type for FormData, browser will set it with boundary
    delete headers['Content-Type']

    const response = await fetchWithTimeout(`${baseURL}${url}`, {
      method: 'POST',
      headers,
      body: formData
    })

    return handleResponse(response)
  }
}

export default api
