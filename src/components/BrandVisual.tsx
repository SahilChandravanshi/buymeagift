export type BrandVisualVariant =
  | 'hero'
  | 'celebrate'
  | 'mark'
  | 'ready'
  | 'empty-projects'
  | 'empty-search'
  | 'qr-badge'

interface BrandVisualProps {
  variant?: BrandVisualVariant
  size?: number
  className?: string
  'aria-label'?: string
}

export function BrandVisual({
  variant = 'mark',
  size,
  className = '',
  'aria-label': ariaLabel,
}: BrandVisualProps) {
  // 1. Studio Hero Gift Box + "You're awesome!" Note Card (transparent multi-theme render)
  if (variant === 'hero') {
    return (
      <img
        src="/brand/hero-gift.webp"
        alt={
          ariaLabel ??
          "Matte blush-cream gift box tied with a coral-orange satin ribbon and a handwritten You're awesome! note card"
        }
        width={size ?? 780}
        height={size ? Math.round((size * 610) / 780) : 610}
        decoding="async"
        draggable={false}
        className={`w-full h-auto object-contain block select-none pointer-events-none brand-float ${className}`.trim()}
      />
    )
  }

  // 2. Opened Celebration Gift Box with Golden Stars, Hearts & Confetti
  if (variant === 'celebrate') {
    const s = size ?? 124
    return (
      <img
        src="/brand/celebrate-gift.webp"
        alt={ariaLabel ?? ''}
        aria-hidden={!ariaLabel}
        width={s}
        height={s}
        decoding="async"
        draggable={false}
        style={className.includes('w-') ? undefined : { width: `${s}px`, height: `${s}px` }}
        className={`inline-block shrink-0 object-contain select-none pointer-events-none brand-bob ${className}`.trim()}
      />
    )
  }

  // 3. Future-Ready High-Contrast QR Center Badge
  if (variant === 'qr-badge') {
    const s = size ?? 56
    return (
      <img
        src="/brand/qr-badge.png"
        alt={ariaLabel ?? ''}
        aria-hidden={!ariaLabel}
        width={s}
        height={s}
        decoding="async"
        draggable={false}
        style={className.includes('w-') ? undefined : { width: `${s}px`, height: `${s}px` }}
        className={`inline-block shrink-0 object-contain select-none pointer-events-none ${className}`.trim()}
      />
    )
  }

  // 4. Studio Gift Box Brand Logo Mark (Navbar, Footer, Floating Button, Embeds, Builder Header)
  if (variant === 'mark') {
    const s = size ?? 36
    return (
      <img
        src="/brand/logo.webp"
        alt={ariaLabel ?? ''}
        aria-hidden={!ariaLabel}
        width={s}
        height={s}
        decoding="async"
        draggable={false}
        style={className.includes('w-') ? undefined : { width: `${s}px`, height: `${s}px` }}
        className={`inline-block shrink-0 object-contain select-none pointer-events-none ${className}`.trim()}
      />
    )
  }

  // 5. Minimal Ready-to-Share Badge (Builder Output Section)
  if (variant === 'ready') {
    const s = size ?? 40
    return (
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center rounded-xl shrink-0 select-none ${className}`.trim()}
        style={{
          width: `${s}px`,
          height: `${s}px`,
          backgroundColor: 'color-mix(in srgb, #f25c36 14%, var(--bg-muted))',
          border: '1px solid var(--border-color)',
          color: '#f25c36',
        }}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="8" width="18" height="4" rx="1" />
          <path d="M12 8v13" />
          <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
          <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
        </svg>
      </span>
    )
  }

  // 6. Minimal Empty-Search Icon Badge
  if (variant === 'empty-search') {
    const s = size ?? 42
    return (
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center rounded-xl shrink-0 select-none ${className}`.trim()}
        style={{
          width: `${s}px`,
          height: `${s}px`,
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          color: 'var(--text-secondary)',
        }}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 opacity-75" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </span>
    )
  }

  // 7. Minimal Empty-Projects Icon Badge
  const s = size ?? 44
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-xl shrink-0 select-none ${className}`.trim()}
      style={{
        width: `${s}px`,
        height: `${s}px`,
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        color: 'var(--text-secondary)',
      }}
    >
      <svg viewBox="0 0 24 24" className="w-5 h-5 opacity-75" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
        <path d="M12 10v6" />
        <path d="M9 13h6" />
      </svg>
    </span>
  )
}
