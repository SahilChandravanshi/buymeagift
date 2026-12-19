import { Link } from 'react-router-dom'
import { BrandVisual } from '@/components/BrandVisual'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer
      className="w-full py-5 px-4 sm:px-6 lg:px-8 transition-colors duration-200"
      style={{
        borderTop: '1px solid var(--border-color)',
        color: 'var(--text-secondary)',
      }}
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-center md:text-left">
        <Link to="/" className="inline-flex items-center gap-2 shrink-0 group">
          <BrandVisual variant="mark" size={26} className="transition-transform group-hover:scale-105" />
          <span
            className="font-bold text-xs tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Buy Me a <span style={{ color: 'var(--accent)' }}>Gift</span>
          </span>
        </Link>

        <span>100% Free, Stateless, UPI-Only Creator Support</span>

        <span>
          © {year} Developed by{' '}
          <a
            href="https://github.com/SahilChandravanshi/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold hover:underline underline-offset-2"
            style={{ color: 'var(--text-primary)' }}
          >
            Sahil Chandravanshi
          </a>
          . All rights reserved.
        </span>
      </div>
    </footer>
  )
}
