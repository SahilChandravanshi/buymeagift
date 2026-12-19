import { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { SiteMode } from '@/lib/config'

interface ThemeContextValue {
  mode: SiteMode
  setMode: (mode: SiteMode) => void
  toggleMode: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)
const STORAGE_KEY = 'buy-me-a-gift-mode'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<SiteMode>(() => {
    if (typeof window === 'undefined') return 'light'
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'dark' || saved === 'light') return saved
    } catch {
      // Ignore private browsing storage errors
    }
    return 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      mode === 'dark' ? 'brand-dark' : 'brand-light'
    )
    try {
      window.localStorage.setItem(STORAGE_KEY, mode)
    } catch {
      // Ignore private browsing storage errors
    }
  }, [mode])

  const toggleMode = () => setModeState((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return (
    <ThemeContext.Provider value={{ mode, setMode: setModeState, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
