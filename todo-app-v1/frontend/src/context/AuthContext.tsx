import React, { createContext, useState, useEffect, useCallback } from 'react'
import type { ReactNode } from 'react'
import type { User, AuthState } from '@/types'
import { login as loginApi, register as registerApi, updateProfile as updateProfileApi, changePassword as changePasswordApi } from '@/api/auth'

interface AuthContextType extends AuthState {
  login: (username: string, password: string) => Promise<void>
  register: (username: string, password: string) => Promise<void>
  logout: () => void
  updateProfile: (username: string) => Promise<void>
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
  })

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userStr = localStorage.getItem('user')
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr) as User
        setState({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        })
      } catch {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setState({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        })
      }
    } else {
      setState({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      })
    }
  }, [])

  const login = useCallback(async (username: string, password: string) => {
    const response = await loginApi({ username, password })
    if (response.success && response.data) {
      const userData: User = {
        id: response.data.id,
        username: response.data.username,
        created_at: response.data.created_at,
      }
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(userData))
      setState({
        user: userData,
        token: response.data.token,
        isAuthenticated: true,
        isLoading: false,
      })
    } else {
      throw new Error(response.error || 'Login failed')
    }
  }, [])

  const register = useCallback(async (username: string, password: string) => {
    const response = await registerApi({ username, password })
    if (response.success && response.data) {
      const userData: User = {
        id: response.data.id,
        username: response.data.username,
        created_at: response.data.created_at,
      }
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(userData))
      setState({
        user: userData,
        token: response.data.token,
        isAuthenticated: true,
        isLoading: false,
      })
    } else {
      throw new Error(response.error || 'Registration failed')
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    })
  }, [])

  const updateProfile = useCallback(async (username: string) => {
    const response = await updateProfileApi(username)
    if (response.success && response.data) {
      const updatedUser: User = {
        id: response.data.id,
        username: response.data.username,
        created_at: response.data.created_at,
        updated_at: response.data.updated_at,
      }
      localStorage.setItem('user', JSON.stringify(updatedUser))
      setState((prev) => ({
        ...prev,
        user: updatedUser,
      }))
    } else {
      throw new Error(response.error || 'Failed to update profile')
    }
  }, [])

  const changePassword = useCallback(async (currentPassword: string, newPassword: string) => {
    const response = await changePasswordApi(currentPassword, newPassword)
    if (!response.success) {
      throw new Error(response.error || 'Failed to change password')
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        register,
        logout,
        updateProfile,
        changePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
