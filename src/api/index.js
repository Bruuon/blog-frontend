import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
})

// Request interceptor — attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor — handle 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/admin/login'
    }
    return Promise.reject(err)
  }
)

// Auth
export const login = (data) => api.post('/api/auth/login', data)
export const register = (data) => api.post('/api/auth/register', data)
export const getMe = () => api.get('/api/auth/me')

// Articles (public)
export const getArticles = (params) => api.get('/api/articles', { params })
export const getArticle = (id) => api.get(`/api/articles/${id}`)

// Articles (admin)
export const adminGetArticles = (params) => api.get('/api/admin/articles', { params })
export const createArticle = (data) => api.post('/api/articles', data)
export const updateArticle = (id, data) => api.put(`/api/articles/${id}`, data)
export const deleteArticle = (id) => api.delete(`/api/articles/${id}`)

// Categories
export const getCategories = () => api.get('/api/categories')
export const createCategory = (data) => api.post('/api/categories', data)
export const updateCategory = (id, data) => api.put(`/api/categories/${id}`, data)
export const deleteCategory = (id) => api.delete(`/api/categories/${id}`)

export default api
