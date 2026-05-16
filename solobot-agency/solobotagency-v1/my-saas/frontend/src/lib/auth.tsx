/**
 * Client-side authentication service
 * Calls the backend /api/auth endpoints
 */
import React, { createContext, useContext, useState, useEffect } from 'react'

// ============================================================
// 🚧 PLACEHOLDER MODE
// Set to `true` to bypass the backend and test the frontend.
// Set to `false` when your real backend is ready — no other
// code changes needed anywhere in the app.
// ============================================================
const PLACEHOLDER_MODE = true

const MOCK_USER = {
  id: 'mock-user-001',
  email: 'demo@solobotagency.com',
  name: 'Demo User',
  plan: 'pro',
}

export interface User {
  id: string
  email: string
  name?: string
  plan?: string
}

export interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name?: string) => Promise<void>
  logout: () => Promise<void>
  setUser: (user: User | null) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Check if user is already logged in (on mount)
  useEffect(() => {
    const checkAuth = async () => {
      if (PLACEHOLDER_MODE) {
        // No session to check — just mark loading as done
        setIsLoading(false)
        return
      }

      try {
        const response = await fetch('/api/auth/me', {
          credentials: 'include',
        })
        if (response.ok) {
          const data = await response.json()
          setUser(data.user)
        }
      } catch (error) {
        console.error('Auth check failed:', error)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  const login = async (email: string, password: string) => {
    if (PLACEHOLDER_MODE) {
      setUser({ ...MOCK_USER, email })
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        const text = await response.text()
        let message = 'Login failed'
        try { message = JSON.parse(text).message || message } catch {}
        throw new Error(message)
      }

      const data = await response.json()
      setUser(data.user)
    } finally {
      setIsLoading(false)
    }
  }

  const signup = async (email: string, password: string, name?: string) => {
    if (PLACEHOLDER_MODE) {
      setUser({ ...MOCK_USER, email, name: name || MOCK_USER.name })
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password, name }),
      })

      if (!response.ok) {
        const text = await response.text()
        let message = 'Signup failed'
        try { message = JSON.parse(text).message || message } catch {}
        throw new Error(message)
      }

      const data = await response.json()
      setUser(data.user)
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    if (PLACEHOLDER_MODE) {
      setUser(null)
      return
    }

    try {
      await fetch('/api/auth/signout', {
        method: 'POST',
        credentials: 'include',
      })
    } finally {
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, isAuthenticated: !!user, login, signup, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}