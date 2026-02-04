import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext(null)

const THEMES = {
  light: {
    name: 'light',
    colors: {
      primary: '#667eea',
      secondary: '#764ba2',
      background: '#ffffff',
      surface: '#f8f9fa',
      text: '#333333',
      textSecondary: '#666666',
      border: '#e9ecef',
      success: '#28a745',
      warning: '#ffc107',
      error: '#dc3545',
      shadow: 'rgba(0, 0, 0, 0.1)'
    }
  },
  dark: {
    name: 'dark',
    colors: {
      primary: '#667eea',
      secondary: '#764ba2',
      background: '#1a1a1a',
      surface: '#2d2d2d',
      text: '#ffffff',
      textSecondary: '#b0b0b0',
      border: '#404040',
      success: '#4caf50',
      warning: '#ffb74d',
      error: '#f44336',
      shadow: 'rgba(0, 0, 0, 0.3)'
    }
  },
  blue: {
    name: 'blue',
    colors: {
      primary: '#2196f3',
      secondary: '#1976d2',
      background: '#0d1b2a',
      surface: '#1b263b',
      text: '#e0e1dd',
      textSecondary: '#778da9',
      border: '#415a77',
      success: '#4caf50',
      warning: '#ff9800',
      error: '#f44336',
      shadow: 'rgba(0, 0, 0, 0.4)'
    }
  },
  purple: {
    name: 'purple',
    colors: {
      primary: '#9c27b0',
      secondary: '#7b1fa2',
      background: '#1a0033',
      surface: '#2d1b4e',
      text: '#f3e5f5',
      textSecondary: '#ce93d8',
      border: '#6a1b9a',
      success: '#66bb6a',
      warning: '#ffa726',
      error: '#ef5350',
      shadow: 'rgba(156, 39, 176, 0.2)'
    }
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')
  const [mounted, setMounted] = useState(false)

  // Detect system preference
  const getSystemTheme = () => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark'
    }
    return 'light'
  }

  // Initialize theme on mount
  useEffect(() => {
    // Check localStorage first
    const savedTheme = localStorage.getItem('theme')
    
    if (savedTheme && THEMES[savedTheme]) {
      setTheme(savedTheme)
    } else {
      // Use system preference
      const systemTheme = getSystemTheme()
      setTheme(systemTheme)
    }
    
    setMounted(true)
  }, [])

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    
    const handleChange = (e) => {
      // Only auto-switch if user hasn't manually set a theme
      const savedTheme = localStorage.getItem('theme')
      if (!savedTheme) {
        setTheme(e.matches ? 'dark' : 'light')
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  // Apply theme CSS variables
  useEffect(() => {
    if (!mounted) return

    const root = document.documentElement
    const themeColors = THEMES[theme].colors

    // Apply CSS variables
    Object.entries(themeColors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value)
    })

    // Save to localStorage
    localStorage.setItem('theme', theme)

    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]')
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', themeColors.background)
    }
  }, [theme, mounted])

  const changeTheme = (newTheme) => {
    if (THEMES[newTheme]) {
      setTheme(newTheme)
    }
  }

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light')
  }

  const resetToSystem = () => {
    localStorage.removeItem('theme')
    const systemTheme = getSystemTheme()
    setTheme(systemTheme)
  }

  const value = {
    theme,
    themes: Object.keys(THEMES),
    changeTheme,
    toggleTheme,
    resetToSystem,
    currentTheme: THEMES[theme],
    systemTheme: getSystemTheme()
  }

  // Prevent flash of unstyled content
  if (!mounted) {
    return null
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
