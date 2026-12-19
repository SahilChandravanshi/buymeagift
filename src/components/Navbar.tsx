import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ChevronDown, ExternalLink, Eye, LayoutGrid, LayoutPanelLeft } from 'lucide-react'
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

  const [viewMenuOpen, setViewMenuOpen] = useState(false)
  const viewMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!viewMenuOpen) return
    const handleClickOutside = (e: MouseEvent) => {
      if (viewMenuRef.current && !viewMenuRef.current.contains(e.target as Node)) {
        setViewMenuOpen(false)
      }
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setViewMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [viewMenuOpen])

  return (
    <header
      className="sticky top-0 z-30 backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-header)',
        borderBottom: '1px solid var(--border-color)',
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <Link
          to="/"
          aria-label="Buy Me a Gift"
          className="flex items-center gap-2 sm:gap-2.5 group shrink-0"
        >
          <div className="h-8 w-8 sm:h-9 sm:w-9 flex items-center justify-center transition-transform group-hover:scale-105 shrink-0">
            <BrandVisual variant="mark" size={36} className="w-8 h-8 sm:w-9 sm:h-9" />
          </div>
          <span className="hidden sm:inline font-extrabold text-base tracking-tight whitespace-nowrap">
            Buy Me a <span style={{ color: 'var(--accent)' }}>Gift</span>
          </span>
        </Link>

        {isLanding && (
          <nav
            aria-label="Landing page sections"
            className="hidden lg:flex items-center gap-7 text-[13.5px] font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            <a href="#gift-ideas" className="brand-nav-link">
              Gift Ideas
            </a>
            <a href="#features" className="brand-nav-link">
              Features
            </a>
            <a href="#themes" className="brand-nav-link">
              Themes
            </a>
            <a href="#faq" className="brand-nav-link">
              FAQ
            </a>
          </nav>
        )}

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <ThemeModeToggle />

          {isBuilder && compactPreviewUrl && creatorPreviewUrl ? (
            <div className="relative" ref={viewMenuRef}>
              <button
                type="button"
                onClick={() => setViewMenuOpen((prev) => !prev)}
                aria-expanded={viewMenuOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold px-3.5 sm:px-4.5 py-2 rounded-full transition-all hover:opacity-95 hover:-translate-y-px whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  background: 'var(--accent-gradient, var(--accent))',
                  color: 'var(--accent-fg)',
                  boxShadow: 'var(--shadow-accent)',
                }}
              >
                <Eye className="w-3.5 h-3.5 shrink-0" />
                <span>View Page</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                    viewMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {viewMenuOpen && (
                <div
                  role="menu"
                  aria-label="Choose page layout to preview"
                  className="absolute right-0 mt-2 w-60 rounded-2xl p-1.5 z-50 space-y-1"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <a
                    href={compactPreviewUrl}
                    target="_blank"
                    rel="noreferrer"
                    role="menuitem"
                    onClick={() => setViewMenuOpen(false)}
                    className="flex items-center justify-between gap-2.5 px-2.5 py-2.5 rounded-xl transition-colors hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                          border: '1px solid var(--border-accent)',
                        }}
                      >
                        <LayoutGrid className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold leading-tight truncate">
                          Compact Card Page
                        </div>
                        <div
                          className="text-[11px] leading-snug truncate mt-0.5"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          Single UPI gift card
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-65" />
                  </a>

                  <a
                    href={creatorPreviewUrl}
                    target="_blank"
                    rel="noreferrer"
                    role="menuitem"
                    onClick={() => setViewMenuOpen(false)}
                    className="flex items-center justify-between gap-2.5 px-2.5 py-2.5 rounded-xl transition-colors hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                          border: '1px solid var(--border-accent)',
                        }}
                      >
                        <LayoutPanelLeft className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold leading-tight truncate">
                          Creator Page
                        </div>
                        <div
                          className="text-[11px] leading-snug truncate mt-0.5"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          2-column profile &amp; projects
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-65" />
                  </a>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/builder"
              className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold px-4 sm:px-5 py-2 rounded-full transition-all hover:opacity-95 hover:-translate-y-px whitespace-nowrap shrink-0"
              style={{
                background: 'var(--accent-gradient, var(--accent))',
                color: 'var(--accent-fg)',
                boxShadow: 'var(--shadow-accent)',
              }}
            >
              <span>Create Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
