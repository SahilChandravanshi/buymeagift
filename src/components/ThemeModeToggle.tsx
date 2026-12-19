import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'

export function ThemeModeToggle({ className = '' }: { className?: string }) {
  const { mode, toggleMode } = useTheme()
  const isDark = mode === 'dark'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggleMode}
      className={`inline-flex items-center p-0.5 rounded-full shrink-0 transition-colors cursor-pointer select-none ${className}`.trim()}
      style={{
        backgroundColor: 'var(--bg-muted)',
        border: '1px solid var(--border-color)',
      }}
    >
      <span
        aria-hidden="true"
        className="h-7 w-7 rounded-full flex items-center justify-center transition-all"
        style={{
          backgroundColor: !isDark ? 'var(--bg-card)' : 'transparent',
          color: !isDark ? 'var(--accent)' : 'var(--text-secondary)',
          boxShadow: !isDark ? '0 1px 4px rgba(0, 0, 0, 0.1)' : 'none',
        }}
      >
        <Sun className="w-3.5 h-3.5" />
      </span>
      <span
        aria-hidden="true"
        className="h-7 w-7 rounded-full flex items-center justify-center transition-all"
        style={{
          backgroundColor: isDark ? 'var(--bg-card)' : 'transparent',
          color: isDark ? 'var(--accent)' : 'var(--text-secondary)',
          boxShadow: isDark ? '0 1px 4px rgba(0, 0, 0, 0.28)' : 'none',
        }}
      >
        <Moon className="w-3.5 h-3.5" />
      </span>
    </button>
  )
}
