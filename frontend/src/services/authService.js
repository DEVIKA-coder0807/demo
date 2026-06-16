import api from './api.js'

const LOCAL_STORAGE_KEY = 'frontend_demo_user'

export async function login({ email, password }) {
  // Use the API layer when available. If no backend is configured, fallback to a simple local auth.
  try {
    const response = await api.post('/auth/login', { email, password })
    return response.data
  } catch (error) {
    if (!import.meta.env.VITE_API_BASE_URL) {
      const savedUser = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '{}')
      if (savedUser?.email === email && password === savedUser?.password) {
        return savedUser
      }
      throw new Error('Invalid email or password')
    }
    throw error
  }
}

export async function register({ name, email, password }) {
  try {
    const response = await api.post('/auth/register', { name, email, password })
    return response.data
  } catch (error) {
    if (!import.meta.env.VITE_API_BASE_URL) {
      const user = { name, email, password, token: `${Date.now()}` }
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(user))
      return user
    }
    throw error
  }
}

export async function getProfile() {
  try {
    const response = await api.get('/auth/profile')
    return response.data
  } catch (error) {
    if (!import.meta.env.VITE_API_BASE_URL) {
      return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || 'null')
    }
    throw error
  }
}
