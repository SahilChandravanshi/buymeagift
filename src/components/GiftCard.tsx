import { useEffect, useRef, useState } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Gift,
  Github,
  Globe,
  IndianRupee,
  Instagram,
  MessageSquare,
  X,
  Youtube,
} from 'lucide-react'
import {
  AVATAR_BG_COLORS,
  buildUpiUri,
  DEFAULT_AVATAR,
  GiftConfig,
  normalizeUrl,
  THEMES,
  ThemeId,
} from '@/lib/config'
import { CustomAvatar } from '@/components/CustomAvatar'
import { GiftIcon } from '@/components/GiftIcon'
import { BrandVisual } from '@/components/BrandVisual'

interface GiftCardProps {
  config: GiftConfig
  compact?: boolean
  fullWidth?: boolean
  hideProfileExtras?: boolean
  showAttribution?: boolean
  widgetTheme?: ThemeId | 'brand-light' | 'brand-dark'
}

function XLogoIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const MAX_MESSAGE_CHARS = 60

function countMessageChars(text: string): number {
  const matches = text.match(/[\p{L}\p{N}]/gu)
  return matches ? matches.length : 0
}

const CONFETTI_COLORS = ['#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#ef4444']

export function GiftCard({ config, compact = false, fullWidth = false, hideProfileExtras = false, showAttribution = false, widgetTheme }: GiftCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(1)
  const [customAmount, setCustomAmount] = useState<string>('')
  const [note, setNote] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const [avatarError, setAvatarError] = useState(false)
  const [thanked, setThanked] = useState(false)
  const [tooltipIdx, setTooltipIdx] = useState<number | null>(null)
  const [messageModalOpen, setMessageModalOpen] = useState(false)
  const qrWrapperRef = useRef<HTMLDivElement>(null)
  const qrIconRef = useRef<HTMLSpanElement>(null)
  const longPressTimerRef = useRef<number | null>(null)

  const avatarMode = config.avatar?.mode ?? (config.avatarUrl ? 'photo' : 'initials')
  const avatarImgSrc = avatarMode === 'photo' ? config.avatarUrl : ''

  useEffect(() => {
    setAvatarError(false)
  }, [avatarImgSrc, avatarMode])

  useEffect(() => {
    if (selectedIndex >= config.tiers.length) {
      setSelectedIndex(Math.max(0, config.tiers.length - 1))
    }
  }, [config.tiers.length, selectedIndex])

  useEffect(() => {
    return () => {
      if (longPressTimerRef.current) window.clearTimeout(longPressTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!messageModalOpen) return
    const prevBody = document.body.style.overflow
    const prevHtml = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMessageModalOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevBody
      document.documentElement.style.overflow = prevHtml
      document.removeEventListener('keydown', onKey)
    }
  }, [messageModalOpen])

  const activeTier = config.tiers[selectedIndex] ?? config.tiers[0]
  const isCustom = Boolean(customAmount && Number(customAmount) > 0)
  const activeAmount = isCustom ? Number(customAmount) : activeTier?.amount ?? 100
  const defaultNote = isCustom
    ? `Gift for ${config.name}`
    : `${activeTier?.name ?? 'Gift'} for ${config.name}`
  const upiUri = buildUpiUri(config.upiId.trim() || 'yourname@upi', config.name.trim() || 'Your Name', activeAmount, note || defaultNote)

  const widgetThemeObj = widgetTheme && !widgetTheme.startsWith('brand-') ? THEMES.find((t) => t.id === widgetTheme) : undefined
  const qrFgColor = widgetThemeObj?.qrFg ?? '#171c28'
  const iconStyle = config.iconStyle ?? '3d'
  const cardRadius = Math.max(0, Math.min(28, config.borderRadius ?? 16))
  const innerRadius = Math.round(cardRadius * 0.65)
  const controlRadius = Math.round(cardRadius * 0.5)
  const avatarFrameRadius = config.avatar?.frameShape === 'square' ? `${innerRadius}px` : '9999px'

  const displayName = config.name.trim() || 'Your Name'
  const giftLabelDisplay = config.giftLabel.trim() || 'Gift'

  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  const initialsBgObj = AVATAR_BG_COLORS.find((c) => c.id === config.avatar?.bgColor)
  const customInitialsBg = initialsBgObj?.hex || ''
  const customInitialsFg = config.avatar?.bgColor === '27272a' ? '#ffffff' : '#18181b'

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(config.upiId.trim() || 'yourname@upi')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback ignored
    }
  }

  const handleTouchStartTile = (idx: number) => {
    if (longPressTimerRef.current) window.clearTimeout(longPressTimerRef.current)
    longPressTimerRef.current = window.setTimeout(() => {
      setTooltipIdx(idx)
    }, 260)
  }

  const handleTouchEndTile = () => {
    if (longPressTimerRef.current) {
      window.clearTimeout(longPressTimerRef.current)
      longPressTimerRef.current = null
    }
    setTooltipIdx(null)
  }

  const handleDownloadQr = () => {
    const qrCanvas = qrWrapperRef.current?.querySelector('canvas')
    if (!qrCanvas) return

    const width = 420
    const height = 520
    const out = document.createElement('canvas')
    out.width = width
    out.height = height
    const ctx = out.getContext('2d')
    if (!ctx) return

    const subtitle = isCustom
      ? `Custom ${giftLabelDisplay} • ₹${activeAmount}`
      : `${activeTier?.name ?? 'Gift'} • ₹${activeAmount}`

    const finalize = (iconImg?: HTMLImageElement) => {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, width, height)

      ctx.strokeStyle = '#e4e4e7'
      ctx.lineWidth = 4
      ctx.strokeRect(8, 8, width - 16, height - 16)

      const prefixText = `Buy ${displayName} a `
      const maxChars = 34
      const trimmedPrefix =
        prefixText.length + giftLabelDisplay.length > maxChars
          ? `Buy ${displayName.slice(0, Math.max(4, maxChars - 6 - giftLabelDisplay.length))}… a `
          : prefixText
      const accentHex = widgetThemeObj?.accent ?? '#f25c36'

      ctx.font = '800 20px "Plus Jakarta Sans", Inter, sans-serif'
      const prefixW = ctx.measureText(trimmedPrefix).width
      const giftW = ctx.measureText(giftLabelDisplay).width
      const headingStartX = (width - (prefixW + giftW)) / 2
      ctx.textAlign = 'left'
      ctx.fillStyle = '#141a29'
      ctx.fillText(trimmedPrefix, headingStartX, 58)
      ctx.fillStyle = accentHex
      ctx.fillText(giftLabelDisplay, headingStartX + prefixW, 58)
      ctx.textAlign = 'center'

      ctx.fillStyle = '#52525b'
      ctx.font = '500 15px Inter, sans-serif'
      if (iconImg) {
        const iconSize = 22
        const gap = 7
        const textWidth = ctx.measureText(subtitle).width
        const startX = (width - (iconSize + gap + textWidth)) / 2
        ctx.drawImage(iconImg, startX, 69, iconSize, iconSize)
        ctx.textAlign = 'left'
        ctx.fillText(subtitle, startX + iconSize + gap, 86)
        ctx.textAlign = 'center'
      } else {
        ctx.fillText(subtitle, width / 2, 86)
      }

      const qrSize = 260
      ctx.drawImage(qrCanvas, (width - qrSize) / 2, 114, qrSize, qrSize)

      ctx.fillStyle = '#18181b'
      ctx.font = '600 16px monospace'
      ctx.fillText(config.upiId || 'yourname@upi', width / 2, 415)

      ctx.fillStyle = '#71717a'
      ctx.font = '400 13px Inter, sans-serif'
      ctx.fillText('Scan with GPay, PhonePe, Paytm or any UPI app', width / 2, 446)
      ctx.fillText('Buy Me a Gift • 0% Fee Direct UPI', width / 2, 480)

      const link = document.createElement('a')
      link.href = out.toDataURL('image/png')
      link.download = `upi-${displayName.toLowerCase().replace(/\s+/g, '-')}-${activeAmount}.png`
      link.click()
    }

    const svgEl = !isCustom ? qrIconRef.current?.querySelector('svg') : null
    if (svgEl) {
      try {
        const serialized = new XMLSerializer().serializeToString(svgEl)
        const blob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' })
        const url = URL.createObjectURL(blob)
        const img = new Image()
        img.onload = () => {
          URL.revokeObjectURL(url)
          finalize(img)
        }
        img.onerror = () => {
          URL.revokeObjectURL(url)
          finalize()
        }
        img.src = url
        return
      } catch {
        // Fallback to text-only subtitle
      }
    }
    finalize()
  }

  const socialItems = [
    { key: 'github', url: normalizeUrl(config.socials.github), icon: Github, label: 'GitHub' },
    { key: 'twitter', url: normalizeUrl(config.socials.twitter), icon: XLogoIcon, label: 'X' },
    { key: 'instagram', url: normalizeUrl(config.socials.instagram), icon: Instagram, label: 'Instagram' },
    { key: 'youtube', url: normalizeUrl(config.socials.youtube), icon: Youtube, label: 'YouTube' },
    { key: 'website', url: normalizeUrl(config.socials.website), icon: Globe, label: 'Website' },
  ].filter((item) => Boolean(item.url))

  return (
    <div
      data-theme={widgetTheme}
      className={`relative w-full ${fullWidth ? '' : 'max-w-115 mx-auto'} transition-colors duration-200`}
      style={{
        backgroundColor: 'var(--bg-card)',
        color: 'var(--text-primary)',
        border: '1px solid var(--border-color)',
        borderRadius: `${cardRadius}px`,
        padding: compact ? '1.25rem' : '1.5rem',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {/* Creator Header */}
      {hideProfileExtras ? (
        <div className="mb-5 text-center">
          <h2 className="font-extrabold text-lg sm:text-xl leading-snug tracking-tight truncate">
            Buy {displayName} a{' '}
            <span style={{ color: 'var(--accent)' }}>{giftLabelDisplay}</span>
          </h2>
        </div>
      ) : (
        <>
      <div className="flex items-start justify-between gap-3.5 mb-5">
        <div className="flex items-start gap-3.5 min-w-0 flex-1">
          {avatarMode === 'avatar' ? (
            <div
              className="h-16 w-16 shrink-0 overflow-hidden flex items-center justify-center transition-all"
              style={{
                borderRadius: avatarFrameRadius,
                border: '1px solid var(--border-color)',
              }}
            >
              <CustomAvatar avatar={config.avatar ?? DEFAULT_AVATAR} size={64} />
            </div>
          ) : avatarImgSrc && !avatarError ? (
            <img
              src={avatarImgSrc}
              alt={displayName}
              onError={() => setAvatarError(true)}
              className="h-16 w-16 shrink-0 object-cover transition-all"
              style={{
                borderRadius: avatarFrameRadius,
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-muted)',
              }}
            />
          ) : (
            <div
              className="h-16 w-16 shrink-0 flex items-center justify-center font-semibold text-base tracking-wide transition-all"
              style={{
                borderRadius: avatarFrameRadius,
                backgroundColor: customInitialsBg || 'var(--accent)',
                color: customInitialsBg ? customInitialsFg : 'var(--accent-fg)',
                border: '1px solid var(--border-color)',
              }}
            >
              {initials || <Gift className="w-4 h-4" />}
            </div>
          )}

          <div className="min-w-0 flex-1 min-h-16 flex flex-col justify-center">
            <h2 className="font-extrabold text-lg sm:text-xl leading-snug tracking-tight truncate">
              Buy {displayName} a{' '}
              <span style={{ color: 'var(--accent)' }}>{giftLabelDisplay}</span>
            </h2>
            {config.bio && (
              <p
                className="text-xs leading-relaxed mt-0.5 break-words whitespace-pre-line line-clamp-3"
                style={{ color: 'var(--text-secondary)' }}
              >
                {config.bio}
              </p>
            )}
          </div>
        </div>

        {/* Social Proof Icons */}
        {socialItems.length > 0 && (
          <div className="flex items-center gap-1 shrink-0 pt-1">
            {socialItems.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.key}
                  href={s.url!}
                  target="_blank"
                  rel="noreferrer"
                  title={s.label}
                  className="p-1.5 rounded-lg transition-opacity hover:opacity-100 opacity-75"
                  style={{
                    backgroundColor: 'var(--bg-muted)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              )
            })}
          </div>
        )}
      </div>
        </>
      )}

      {thanked ? (
        <div
          className="relative overflow-hidden flex flex-col items-center justify-center text-center py-8 px-4 mb-3"
          style={{
            borderRadius: `${innerRadius}px`,
            backgroundColor: 'var(--bg-muted)',
            border: '1px solid var(--border-color)',
          }}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={i}
                className="confetti-piece absolute top-0 w-2 h-2 rounded-xs"
                style={{
                  left: `${(i * 19 + 7) % 95}%`,
                  backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                  animationDelay: `${(i % 6) * 0.12}s`,
                }}
              />
            ))}
          </div>

          <div className="mb-2 flex items-center justify-center">
            <BrandVisual variant="celebrate" size={124} />
          </div>
          <h3 className="text-base font-bold mb-1">Thank you for the {giftLabelDisplay.toLowerCase()}!</h3>
          <p
            className="text-xs leading-relaxed max-w-xs mb-3"
            style={{ color: 'var(--text-secondary)' }}
          >
            {config.thankYouMessage || 'Thank you so much for your support!'}
          </p>
          <p
            className="text-[11px] leading-relaxed max-w-xs mb-4 px-3 py-2 rounded-lg"
            style={{
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-color)',
            }}
          >
            This page can&apos;t confirm payments for now — that&apos;s why it&apos;s
            commission-free. Check your transaction history to confirm payment.
          </p>
          <button
            type="button"
            onClick={() => setThanked(false)}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-opacity hover:opacity-85"
            style={{
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
            }}
          >
            Send another {giftLabelDisplay.toLowerCase()}
          </button>
        </div>
      ) : (
        <>
          {/* Adaptive 3-per-row Gift Ladder Grid with Hover & Long-Press Full-Text Tooltip */}
          <div className="space-y-3 mb-4">
            <div className="grid grid-cols-6 gap-2.5">
              {config.tiers.map((tier, idx) => {
                const isSelected = !isCustom && selectedIndex === idx
                const isTooltipOpen = tooltipIdx === idx
                const count = config.tiers.length
                const mobileSpan =
                  count === 1 || (count % 2 === 1 && idx === count - 1)
                    ? 'col-span-6'
                    : 'col-span-3'
                let desktopSpan = 'sm:col-span-2'
                if (count === 4) {
                  desktopSpan = 'sm:col-span-3'
                } else if (count === 5) {
                  desktopSpan = idx < 3 ? 'sm:col-span-2' : 'sm:col-span-3'
                }
                const spanClass = `${mobileSpan} ${desktopSpan}`

                return (
                  <div key={`${tier.name}-${idx}`} className={`${spanClass} relative`}>
                    {/* Floating Full-Text Tooltip on Hover or Long-Press */}
                    {isTooltipOpen && (
                      <div
                        role="tooltip"
                        className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-40 w-48 max-w-55 p-2.5 rounded-xl text-center shadow-lg"
                        style={{
                          backgroundColor: 'var(--bg-card)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-color)',
                          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.22)',
                        }}
                      >
                        <div className="flex items-center justify-center gap-1.5 font-semibold text-xs">
                          <GiftIcon id={tier.icon} style={iconStyle} size={18} />
                          <span>{tier.name || 'Gift'}</span>
                          <span className="font-mono">• ₹{tier.amount}</span>
                        </div>
                        {tier.tagline && (
                          <p
                            className="text-[11px] leading-snug mt-1 break-words"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {tier.tagline}
                          </p>
                        )}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedIndex(idx)
                        setCustomAmount('')
                      }}
                      onMouseEnter={() => setTooltipIdx(idx)}
                      onMouseLeave={() => setTooltipIdx((prev) => (prev === idx ? null : prev))}
                      onTouchStart={() => handleTouchStartTile(idx)}
                      onTouchEnd={handleTouchEndTile}
                      onTouchCancel={handleTouchEndTile}
                      onTouchMove={handleTouchEndTile}
                      className="w-full h-full flex flex-col justify-between p-2.5 text-left transition-all cursor-pointer select-none"
                      style={{
                        borderRadius: `${innerRadius}px`,
                        backgroundColor: isSelected
                          ? 'var(--tile-active-bg, var(--accent))'
                          : 'var(--bg-muted)',
                        color: isSelected
                          ? 'var(--tile-active-fg, var(--accent-fg))'
                          : 'var(--text-primary)',
                        border: `1.5px solid ${isSelected ? 'var(--accent)' : 'var(--border-color)'}`,
                      }}
                    >
                      {/* Top: Large full-height logo on left, Amount + Tagline on right */}
                      <div className="flex items-center gap-2.5 w-full min-w-0 flex-1">
                        <span className="shrink-0 flex items-center justify-center">
                          <GiftIcon
                            id={tier.icon}
                            style={iconStyle}
                            size={38}
                            className="w-9 h-9 sm:w-10 sm:h-10"
                          />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm sm:text-base font-bold font-mono leading-tight tracking-tight truncate">
                            ₹{tier.amount}
                          </div>
                          {tier.tagline && (
                            <div
                              className="text-[11px] leading-snug line-clamp-2 mt-0.5"
                              style={{ opacity: isSelected ? 0.85 : 0.75 }}
                            >
                              {tier.tagline}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Bottom: Center-aligned Gift Item Name */}
                      <div
                        className="mt-2 pt-1.5 text-xs font-semibold leading-tight truncate w-full text-center"
                        style={{
                          borderTop: `1px solid ${
                            isSelected
                              ? 'var(--tile-active-divider, rgba(255,255,255,0.22))'
                              : 'var(--border-color)'
                          }`,
                        }}
                      >
                        {tier.name || 'Gift'}
                      </div>
                    </button>
                  </div>
                )
              })}
            </div>

            {/* Custom Amount & Note */}
            <div className="grid grid-cols-2 gap-2">
              <div
                className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs"
                style={{
                  borderRadius: `${controlRadius}px`,
                  backgroundColor: 'var(--bg-input)',
                  border: `1px solid ${isCustom ? 'var(--accent)' : 'var(--border-color)'}`,
                }}
              >
                <IndianRupee className="w-3.5 h-3.5 shrink-0 opacity-65" />
                <input
                  type="number"
                  min="1"
                  placeholder="Custom ₹"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full bg-transparent outline-none text-xs font-medium"
                  style={{ color: 'var(--text-primary)' }}
                />
              </div>
              <button
                type="button"
                onClick={() => setMessageModalOpen(true)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-left truncate cursor-pointer transition-opacity hover:opacity-85"
                style={{
                  borderRadius: `${controlRadius}px`,
                  backgroundColor: 'var(--bg-input)',
                  border: `1px solid ${note.trim() ? 'var(--accent)' : 'var(--border-color)'}`,
                  color: note.trim() ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                <MessageSquare className="w-3.5 h-3.5 shrink-0 opacity-65" />
                <span className="truncate">
                  {note.trim() ? note.trim() : 'Add message (optional)'}
                </span>
              </button>
            </div>
          </div>

          {/* QR Code Display + Clickable UPI ID */}
          <div className="flex flex-col items-center justify-center py-3 px-2 mb-4">
            <span ref={qrIconRef} className="hidden" aria-hidden="true">
              <GiftIcon id={activeTier?.icon} style={iconStyle} size={24} />
            </span>
            <div ref={qrWrapperRef} className="bg-white p-2.5 rounded-xl shadow-xs">
              <QRCodeCanvas
                value={upiUri}
                size={compact ? 192 : 212}
                fgColor={qrFgColor}
                bgColor="#ffffff"
                level="M"
                includeMargin={false}
              />
            </div>

            <a
              href={upiUri}
              title={`Tap to pay ₹${activeAmount} via your UPI app`}
              className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium tracking-tight max-w-full truncate hover:opacity-80 transition-opacity"
              style={{
                backgroundColor: 'var(--bg-muted)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
              }}
            >
              <span className="truncate">{config.upiId || 'yourname@upi'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-65" />
            </a>

            <p
              className="text-[11px] mt-1.5 text-center font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              Scan or tap UPI ID to pay via any UPI app •{' '}
              <strong style={{ color: 'var(--text-primary)' }}>₹{activeAmount}</strong>
            </p>
          </div>

          {/* Primary Actions */}
          <div className="grid grid-cols-2 gap-2.5 mb-2.5">
            <button
              type="button"
              onClick={handleDownloadQr}
              className="flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer"
              style={{
                borderRadius: `${controlRadius}px`,
                background: 'var(--accent-gradient, var(--accent))',
                color: 'var(--accent-fg)',
              }}
            >
              <Download className="w-3.5 h-3.5" />
              Download QR
            </button>
            <button
              type="button"
              onClick={handleCopyUpi}
              className="flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold transition-opacity hover:opacity-85 cursor-pointer"
              style={{
                borderRadius: `${controlRadius}px`,
                backgroundColor: 'var(--bg-muted)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
              }}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied!' : 'Copy UPI ID'}
            </button>
          </div>

          {/* Solid "I've sent the gift!" Button */}
          <button
            type="button"
            onClick={() => setThanked(true)}
            className="w-full flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold shadow-xs transition-opacity hover:opacity-90 active:scale-[0.99] cursor-pointer"
            style={{
              borderRadius: `${controlRadius}px`,
              backgroundColor: 'var(--success-bg)',
              color: 'var(--success-fg)',
            }}
          >
            <CheckCircle2 className="w-4 h-4" />
            I&apos;ve sent the {giftLabelDisplay.toLowerCase()}!
          </button>
        </>
      )}

      {/* Card Footer */}
      <div
        className="mt-4 pt-3 text-center text-[11px] flex flex-col items-center justify-center gap-1"
        style={{
          borderTop: '1px solid var(--border-color)',
          color: 'var(--text-secondary)',
        }}
      >
        <span>100% Free • 0% Platform Fee • Direct UPI</span>
        {showAttribution && (
          <span className="inline-flex items-center gap-1.5 text-[10px] opacity-90 mt-0.5">
            <BrandVisual variant="mark" size={20} />
            <span>
              Buy Me a Gift • Developed by{' '}
            <a
              href="https://github.com/SahilChandravanshi/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold underline underline-offset-2 hover:opacity-100 transition-opacity"
              style={{ color: 'var(--text-primary)' }}
            >
              Sahil Chandravanshi
            </a>
            </span>
          </span>
        )}
      </div>
 
      {/* Add Message Pop-up Modal */}
      {messageModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)', backdropFilter: 'blur(4px)' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setMessageModalOpen(false)
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Add message"
            className="w-full max-w-sm rounded-2xl p-4 sm:p-5 space-y-3"
            style={{
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.35)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold">Add message (optional)</h3>
              <button
                type="button"
                onClick={() => setMessageModalOpen(false)}
                className="p-1 rounded-lg opacity-70 hover:opacity-100 cursor-pointer"
                style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-primary)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <textarea
              rows={3}
              autoFocus
              value={note}
              onChange={(e) => {
                const next = e.target.value
                if (countMessageChars(next) <= MAX_MESSAGE_CHARS) {
                  setNote(next)
                }
              }}
              placeholder="Write a short message to include with your UPI gift..."
              className="w-full p-3 rounded-xl text-xs sm:text-sm outline-none resize-none"
              style={{
                backgroundColor: 'var(--bg-input)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
              }}
            />

            <div className="flex items-center justify-between text-[11px]">
              <span style={{ color: 'var(--text-secondary)' }}>
                Spaces &amp; special characters aren&apos;t counted
              </span>
              <span
                className="font-mono font-semibold"
                style={{
                  color:
                    countMessageChars(note) >= MAX_MESSAGE_CHARS
                      ? '#ef4444'
                      : 'var(--text-primary)',
                }}
              >
                {countMessageChars(note)}/{MAX_MESSAGE_CHARS}
              </span>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              {note && (
                <button
                  type="button"
                  onClick={() => setNote('')}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-muted)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setMessageModalOpen(false)}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-fg)',
                }}
              >
                Save Message
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}