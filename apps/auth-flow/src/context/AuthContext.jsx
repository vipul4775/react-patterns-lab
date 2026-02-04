import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AuthContext = createContext(null)

// Mock users database
const MOCK_USERS = [
  { id: 1, email: 'admin@example.com', password: 'admin123', name: 'Admin User', role: 'admin' },
  { id: 2, email: 'user@example.com', password: 'user123', name: 'Regular User', role: 'user' },
  { id: 3, email: 'demo@example.com', password: 'demo123', name: 'Demo User', role: 'user' }
]

// Mock API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Check for existing session on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('authToken')
        const userData = localStorage.getItem('userData')
        
        if (token && userData) {
          // Simulate token validation
          await delay(500)
          setUser(JSON.parse(userData))
        }
      } catch (err) {
        console.error('Auth check failed:', err)
        localStorage.removeItem('authToken')
        localStorage.removeItem('userData')
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  // Login function
  const login = useCallback(async (email, password) => {
    setLoading(true)
    setError(null)

    try {
      // Simulate API call
      await delay(1000)

      // Find user
      const foundUser = MOCK_USERS.find(
        u => u.email === email && u.password === password
      )

      if (!foundUser) {
        throw new Error('Invalid email or password')
      }

      // Generate mock token
      const token = btoa(`${foundUser.id}-${Date.now()}`)
      
      // Store in localStorage
      localStorage.setItem('authToken', token)
      localStorage.setItem('userData', JSON.stringify({
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        role: foundUser.role
      }))

      setUser({
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        role: foundUser.role
      })

      return { success: true }
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [])

  // Register function
  const register = useCallback(async (name, email, password) => {
    setLoading(true)
    setError(null)

    try {
      // Simulate API call
      await delay(1000)

      // Check if user exists
      const existingUser = MOCK_USERS.find(u => u.email === email)
      if (existingUser) {
        throw new Error('User already exists')
      }

      // Create new user
      const newUser = {
        id: MOCK_USERS.length + 1,
        email,
        name,
        role: 'user'
      }

      // Generate mock token
      const token = btoa(`${newUser.id}-${Date.now()}`)
      
      // Store in localStorage
      localStorage.setItem('authToken', token)
      localStorage.setItem('userData', JSON.stringify(newUser))

      setUser(newUser)

      return { success: true }
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [])

  // Logout function with cleanup
  const logout = useCallback(async () => {
    setLoading(true)

    try {
      // Simulate API call
      await delay(500)

      // Clear localStorage
      localStorage.removeItem('authToken')
      localStorage.removeItem('userData')

      // Clear user state
      setUser(null)
      setError(null)

      return { success: true }
    } catch (err) {
      console.error('Logout failed:', err)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [])

  // Update user profile
  const updateProfile = useCallback(async (updates) => {
    setLoading(true)
    setError(null)

    try {
      await delay(800)

      const updatedUser = { ...user, ...updates }
      
      localStorage.setItem('userData', JSON.stringify(updatedUser))
      setUser(updatedUser)

      return { success: true }
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }, [user])

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
