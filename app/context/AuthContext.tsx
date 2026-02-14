'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import apiClient from '@/app/lib/api'
import { User, LoginRequest, SignupRequest, AuthResponse } from '@/app/lib/types'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (data: LoginRequest) => Promise<void>
  signup: (data: SignupRequest) => Promise<void>
  logout: () => void
  error: string | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Check if user is logged in on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token')
        if (token) {
          // Verify token by fetching user profile
          const response = await apiClient.get('/auth/me')
          setUser(response.data)
        }
      } catch (err) {
        localStorage.removeItem('token')
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  const login = async (data: LoginRequest) => {
    try {
      setError(null)
      setIsLoading(true)
      const response = await apiClient.post<AuthResponse>('/auth/login', data)
      localStorage.setItem('token', response.data.token)
      setUser(response.data.user)
    } catch (err: any) {
      const message = err.response?.data?.message || 'Login failed'
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const signup = async (data: SignupRequest) => {
    try {
      setError(null)
      setIsLoading(true)
      const response = await apiClient.post<AuthResponse>('/auth/signup', data)
      localStorage.setItem('token', response.data.token)
      setUser(response.data.user)
    } catch (err: any) {
      const message = err.response?.data?.message || 'Signup failed'
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
    setError(null)
  }

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    error,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
