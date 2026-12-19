export type MascotPose =
  | 'hero'
  | 'celebrate'
  | 'cta'
  | 'wave'
  | 'proud'
  | 'peek'
  | 'curious'
  | 'welcome'
  | 'mark'
  | 'qr-badge'

interface BrandMascotProps {
  pose?: MascotPose
  size?: number
  className?: string
  'aria-label'?: string
}

const POSE_ASSETS: Record<MascotPose, { src: string; defaultSize: number; animClass?: string }> = {
  hero: { src: '/mascot/hero.webp', defaultSize: 420, animClass: 'mascot-float' },
  celebrate: { src: '/mascot/celebrate.webp', defaultSize: 112, animClass: 'mascot-bob' },
  cta: { src: '/mascot/cta.webp', defaultSize: 76 },
  wave: { src: '/mascot/wave.webp', defaultSize: 48 },
  proud: { src: '/mascot/proud.webp', defaultSize: 46 },
  peek: { src: '/mascot/peek.webp', defaultSize: 88 },
  curious: { src: '/mascot/curious.webp', defaultSize: 64 },
  welcome: { src: '/mascot/welcome.webp', defaultSize: 72 },
  mark: { src: '/mascot/mark.webp', defaultSize: 36 },
  'qr-badge': { src: '/mascot/qr-badge.png', defaultSize: 56 },
}

export function BrandMascot({
  pose = 'wave',
  size,
  className = '',
  'aria-label': ariaLabel,
}: BrandMascotProps) {
  const meta = POSE_ASSETS[pose]
  const resolvedSize = size ?? meta.defaultSize

  // Peeking pose renders Boxy + overhanging hands cleanly gripping over a theme-aware hairline
  if (pose === 'peek') {
    const heightPx = Math.round((resolvedSize * 337) / 360)
    return (
      <span
        className={`relative inline-flex items-end justify-center shrink-0 select-none ${className}`.trim()}
        style={{ width: `${resolvedSize}px`, height: `${heightPx}px` }}
      >
        <span
          aria-hidden="true"
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{
            top: '89.8%',
            backgroundColor: 'var(--border-color)',
          }}
        />
        <img
          src={meta.src}
          alt={ariaLabel ?? ''}
          aria-hidden={!ariaLabel}
          width={resolvedSize}
          height={heightPx}
          decoding="async"
          draggable={false}
          className="relative z-10 w-full h-full object-contain block pointer-events-none select-none"
        />
      </span>
    )
  }

  // Hero pose scales responsively to fill its container cleanly
  if (pose === 'hero') {
    return (
      <img
        src={meta.src}
        alt={ariaLabel ?? 'Buy Me a Gift 3D clay mascot surrounded by floating gifts'}
        width={size ?? 680}
        height={size ?? 680}
        decoding="async"
        draggable={false}
        className={`w-full h-auto object-contain block select-none pointer-events-none ${meta.animClass ?? ''} ${className}`.trim()}
      />
    )
  }

  return (
    <img
      src={meta.src}
      alt={ariaLabel ?? ''}
      aria-hidden={!ariaLabel}
      width={resolvedSize}
      height={resolvedSize}
      decoding="async"
      draggable={false}
      style={className.includes('w-') ? undefined : { width: `${resolvedSize}px`, height: `${resolvedSize}px` }}
      className={`inline-block shrink-0 object-contain select-none pointer-events-none ${meta.animClass ?? ''} ${className}`.trim()}
    />
  )
}
