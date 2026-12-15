export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer
      className="w-full py-4 px-4 sm:px-6 lg:px-8 text-center transition-colors duration-200"
      style={{
        borderTop: '1px solid var(--border-color)',
        color: 'var(--text-secondary)',
      }}
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
        <span>Buy Me a Gift • 100% Free, Stateless, UPI-Only Creator Support</span>
        <span>
          © {year} Developed and maintained by{' '}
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
