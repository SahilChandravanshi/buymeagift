import { Link, useLocation } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { BrandVisual } from '@/components/BrandVisual'
import { ThemeModeToggle } from '@/components/ThemeModeToggle'

interface NavbarProps {
  compactPreviewUrl?: string
  creatorPreviewUrl?: string
}

export function Navbar({ compactPreviewUrl, creatorPreviewUrl }: NavbarProps) {
  const location = useLocation()
  const isBuilder = location.pathname === '/builder'
  const isLanding = location.pathname === '/'

  return (
    <header
      className="sticky top-0 z-30 backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-header)',
        borderBottom: '1px solid var(--border-color)',
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="h-8 w-8 sm:h-9 sm:w-9 flex items-center justify-center transition-transform group-hover:scale-105 shrink-0">
            <BrandVisual variant="mark" size={34} className="w-8 h-8 sm:w-9 sm:h-9" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm sm:text-base tracking-tight whitespace-nowrap">
              Buy Me a <span style={{ color: 'var(--accent)' }}>Gift</span>
            </span>
            <span
              className="hidden sm:inline-block text-[11px] font-medium px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: 'var(--bg-muted)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
              }}
            >
              Free • UPI Only
            </span>
          </div>
        </Link>

        {isLanding && (
          <nav
            aria-label="Landing page sections"
            className="hidden lg:flex items-center gap-6 text-xs sm:text-sm font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            <a href="#gift-ideas" className="hover:opacity-100 opacity-85 transition-opacity">
              Gift Ideas
            </a>
            <a href="#features" className="hover:opacity-100 opacity-85 transition-opacity">
              Features
            </a>
            <a href="#themes" className="hover:opacity-100 opacity-85 transition-opacity">
              Themes
            </a>
            <a href="#faq" className="hover:opacity-100 opacity-85 transition-opacity">
              FAQ
            </a>
          </nav>
        )}

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <ThemeModeToggle />

          {isBuilder && compactPreviewUrl && creatorPreviewUrl ? (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <a
                href={compactPreviewUrl}
                target="_blank"
                rel="noreferrer"
                title="Preview Compact Card Page"
                className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium px-2.5 sm:px-3 py-2 rounded-full transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <span>Compact Card</span>
                <ExternalLink className="w-3 h-3 opacity-75" />
              </a>
              <a
                href={creatorPreviewUrl}
                target="_blank"
                rel="noreferrer"
                title="Preview 2-Column Creator Page"
                className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold px-3 sm:px-3.5 py-2 rounded-full transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-fg)',
                  boxShadow: 'var(--shadow-accent)',
                }}
              >
                <span>Creator Page</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ) : (
            <Link
              to="/builder"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3.5 sm:px-4.5 py-2 rounded-full transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-fg)',
                boxShadow: 'var(--shadow-accent)',
              }}
            >
              Create Page
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
