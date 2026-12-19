import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'

export function ThemeModeToggle({ className = '' }: { className?: string }) {
  const { mode, setMode } = useTheme()

  return (
    <div
      role="group"
      aria-label="Color mode"
      className={`inline-flex items-center p-0.5 rounded-full shrink-0 transition-colors ${className}`.trim()}
      style={{
        backgroundColor: 'var(--bg-muted)',
        border: '1px solid var(--border-color)',
      }}
    >
      <button
        type="button"
        onClick={() => setMode('light')}
        aria-pressed={mode === 'light'}
        aria-label="Switch to light mode"
        title="Light mode"
        className="h-7 w-7 rounded-full flex items-center justify-center transition-all cursor-pointer"
        style={{
          backgroundColor: mode === 'light' ? 'var(--bg-card)' : 'transparent',
          color: mode === 'light' ? 'var(--accent)' : 'var(--text-secondary)',
          boxShadow: mode === 'light' ? '0 1px 4px rgba(0, 0, 0, 0.1)' : 'none',
        }}
      >
        <Sun className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={() => setMode('dark')}
        aria-pressed={mode === 'dark'}
        aria-label="Switch to dark mode"
        title="Dark mode"
        className="h-7 w-7 rounded-full flex items-center justify-center transition-all cursor-pointer"
        style={{
          backgroundColor: mode === 'dark' ? 'var(--bg-card)' : 'transparent',
          color: mode === 'dark' ? 'var(--accent)' : 'var(--text-secondary)',
          boxShadow: mode === 'dark' ? '0 1px 4px rgba(0, 0, 0, 0.28)' : 'none',
        }}
      >
        <Moon className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}
