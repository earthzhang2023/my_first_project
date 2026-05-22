import apiClient from './client'
import type { LoginCredentials, RegisterCredentials, AuthResponse, ApiResponse, User } from '@/types'

interface RawAuthResponse {
  id: number
  username: string
  created_at: string
  token: string
}

export const login = async (credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> => {
  const response = await apiClient.post<ApiResponse<RawAuthResponse>>('/auth/login', credentials)
  if (response.data.success && response.data.data) {
    const raw = response.data.data
    return {
      success: true,
      data: {
        id: raw.id,
        username: raw.username,
        created_at: raw.created_at,
        token: raw.token
      }
    }
  }
  return { success: false, error: response.data.error || 'Login failed' }
}

export const register = async (credentials: RegisterCredentials): Promise<ApiResponse<AuthResponse>> => {
  const response = await apiClient.post<ApiResponse<RawAuthResponse>>('/auth/register', credentials)
  if (response.data.success && response.data.data) {
    const raw = response.data.data
    return {
      success: true,
      data: {
        id: raw.id,
        username: raw.username,
        created_at: raw.created_at,
        token: raw.token
      }
    }
  }
  return { success: false, error: response.data.error || 'Registration failed' }
}

export const getProfile = async (): Promise<ApiResponse<User>> => {
  const response = await apiClient.get<ApiResponse<User>>('/user/profile')
  return response.data
}

export const updateProfile = async (username: string): Promise<ApiResponse<User>> => {
  const response = await apiClient.put<ApiResponse<User>>('/user/profile', { username })
  return response.data
}

export const changePassword = async (current_password: string, new_password: string): Promise<ApiResponse<{ message: string }>> => {
  const response = await apiClient.put<ApiResponse<{ message: string }>>('/user/password', { current_password, new_password })
  return response.data
}
