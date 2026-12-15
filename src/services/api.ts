/**
 * API service
 * Central place for all backend requests.
 */

import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach token to every request if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth
export const register = (data: { email: string; password: string; firstName?: string; lastName?: string; phone?: string }) =>
  api.post('/auth/register', data)

export const login = (data: { email: string; password: string }) =>
  api.post('/auth/login', data)

export const getMe = () => api.get('/auth/me')

// Categories
export const getCategories = () => api.get('/categories')

// Products
export const getProducts = (params?: {
  category?: string
  search?: string
  featured?: boolean
  page?: number
  limit?: number
}) => api.get('/products', { params })

export const getProductBySlug = (slug: string) => api.get(`/products/${slug}`)

// Orders
export const createOrder = (data: any) => api.post('/orders', data)
export const getMyOrders = () => api.get('/orders/my-orders')
export const getOrderById = (id: string) => api.get(`/orders/${id}`)

// Contact
export const submitContact = (data: { name: string; email: string; phone?: string; subject: string; message: string }) =>
  api.post('/contact', data)

// Admin
export const getAdminStats = () => api.get('/admin/stats')
export const getAllOrders = () => api.get('/orders')
export const updateOrderStatus = (id: string, data: { status?: string; trackingNumber?: string; paymentStatus?: string }) =>
  api.patch(`/orders/${id}/status`, data)
export const getContactMessages = () => api.get('/contact')
export const markMessageRead = (id: string) => api.patch(`/contact/${id}/read`)

// Admin product & category helpers
export const createProduct = (data: any) => api.post('/products', data)
export const updateProduct = (id: string, data: any) => api.put(`/products/${id}`, data)
export const deleteProduct = (id: string) => api.delete(`/products/${id}`)
export const createCategory = (data: any) => api.post('/categories', data)
export const updateCategory = (id: string, data: any) => api.put(`/categories/${id}`, data)
export const deleteCategory = (id: string) => api.delete(`/categories/${id}`)

// Upload product image (FormData with field name "image")
export const uploadProductImage = (productId: string, file: File) => {
  const formData = new FormData()
  formData.append("image", file)
  return api.post(`/products/${productId}/images`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  })
}

export default api
