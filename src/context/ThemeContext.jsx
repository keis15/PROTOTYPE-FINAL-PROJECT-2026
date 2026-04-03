import { createContext, useContext, useState, useEffect } from 'react'

const THEME_KEY = 'rapidaid_theme'

function getStoredTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY)
    if (t === 'dark' || t === 'light') return t
  } catch (_) {}
  return null
}

function setStoredTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch (_) {}
}

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => getStoredTheme() || 'dark')

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('dark')
    if (theme === 'dark') {
      root.classList.add('dark')
    }
    setStoredTheme(theme)
  }, [theme])

  const setTheme = (value) => {
    const next = value === 'dark' || value === 'light' ? value : (theme === 'dark' ? 'light' : 'dark')
    setThemeState(next)
  }

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark')

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
