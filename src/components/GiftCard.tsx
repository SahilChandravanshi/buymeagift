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
  Heart,
  IndianRupee,
  Instagram,
  Youtube,
} from 'lucide-react'
import {
  AVATAR_BG_COLORS,
  buildUpiUri,
  DEFAULT_AVATAR,
  GiftConfig,
  normalizeUrl,
  THEMES,
} from '@/lib/config'
import { CustomAvatar } from '@/components/CustomAvatar'

interface GiftCardProps {
  config: GiftConfig
  compact?: boolean
  fullWidth?: boolean
}

function XLogoIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const CONFETTI_COLORS = ['#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#ef4444']

export function GiftCard({ config, compact = false, fullWidth = false }: GiftCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(1)
  const [customAmount, setCustomAmount] = useState<string>('')
  const [note, setNote] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const [avatarError, setAvatarError] = useState(false)
  const [thanked, setThanked] = useState(false)
  const [tooltipIdx, setTooltipIdx] = useState<number | null>(null)
  const qrWrapperRef = useRef<HTMLDivElement>(null)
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

  const activeTier = config.tiers[selectedIndex] ?? config.tiers[0]
  const isCustom = Boolean(customAmount && Number(customAmount) > 0)
  const activeAmount = isCustom ? Number(customAmount) : activeTier?.amount ?? 100
  const defaultNote = isCustom
    ? `Gift for ${config.name}`
    : `${activeTier?.name ?? 'Gift'} for ${config.name}`
  const upiUri = buildUpiUri(config.upiId, config.name, activeAmount, note || defaultNote)

  const themeObj = THEMES.find((t) => t.id === config.theme) ?? THEMES[0]
  const cardRadius = Math.max(0, Math.min(28, config.borderRadius ?? 16))
  const innerRadius = Math.round(cardRadius * 0.65)
  const controlRadius = Math.round(cardRadius * 0.5)

  const displayName = config.name.trim() || 'Your Name'
  const giftLabelDisplay = config.giftLabel.trim() || 'Gift'
  const headerHeading = `Buy ${displayName} a ${giftLabelDisplay}`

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
      await navigator.clipboard.writeText(config.upiId)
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

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, height)

    ctx.strokeStyle = '#e4e4e7'
    ctx.lineWidth = 4
    ctx.strokeRect(8, 8, width - 16, height - 16)

    ctx.fillStyle = '#18181b'
    ctx.font = 'bold 20px Inter, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(headerHeading.slice(0, 34), width / 2, 58)

    ctx.fillStyle = '#52525b'
    ctx.font = '500 15px Inter, sans-serif'
    const subtitle = isCustom
      ? `Custom ${giftLabelDisplay} • ₹${activeAmount}`
      : `${activeTier?.icon ?? '🎁'} ${activeTier?.name ?? 'Gift'} • ₹${activeAmount}`
    ctx.fillText(subtitle, width / 2, 86)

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

  const socialItems = [
    { key: 'github', url: normalizeUrl(config.socials.github), icon: Github, label: 'GitHub' },
    { key: 'twitter', url: normalizeUrl(config.socials.twitter), icon: XLogoIcon, label: 'X' },
    { key: 'instagram', url: normalizeUrl(config.socials.instagram), icon: Instagram, label: 'Instagram' },
    { key: 'youtube', url: normalizeUrl(config.socials.youtube), icon: Youtube, label: 'YouTube' },
    { key: 'website', url: normalizeUrl(config.socials.website), icon: Globe, label: 'Website' },
  ].filter((item) => Boolean(item.url))

  return (
    <div
      data-theme={config.theme}
      className={`relative w-full ${fullWidth ? '' : 'max-w-[460px] mx-auto'} transition-colors duration-200`}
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
      <div className={`flex items-center justify-between gap-3.5 ${config.bio ? 'mb-3.5' : 'mb-6'}`}>
        <div className="flex items-center gap-3.5 min-w-0">
          {avatarMode === 'avatar' ? (
            <div
              className="h-16 w-16 shrink-0 rounded-full overflow-hidden flex items-center justify-center"
              style={{ border: '1px solid var(--border-color)' }}
            >
              <CustomAvatar avatar={config.avatar ?? DEFAULT_AVATAR} size={64} />
            </div>
          ) : avatarImgSrc && !avatarError ? (
            <img
              src={avatarImgSrc}
              alt={displayName}
              onError={() => setAvatarError(true)}
              className="h-16 w-16 shrink-0 rounded-full object-cover"
              style={{
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-muted)',
              }}
            />
          ) : (
            <div
              className="h-16 w-16 shrink-0 flex items-center justify-center font-semibold text-base tracking-wide rounded-full"
              style={{
                backgroundColor: customInitialsBg || 'var(--accent)',
                color: customInitialsBg ? customInitialsFg : 'var(--accent-fg)',
                border: '1px solid var(--border-color)',
              }}
            >
              {initials || <Gift className="w-4 h-4" />}
            </div>
          )}

          <div className="min-w-0">
            <h2 className="font-semibold text-sm sm:text-base leading-tight truncate">
              {headerHeading}
            </h2>
            <p
              className="text-[11px] mt-0.5 flex items-center gap-1"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Gift className="w-3 h-3 shrink-0" />
              <span>Direct UPI • 0% Platform Fee</span>
            </p>
          </div>
        </div>

        {/* Social Proof Icons */}
        {socialItems.length > 0 && (
          <div className="flex items-center gap-1 shrink-0">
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

      {config.bio && (
        <p className="text-xs leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
          {config.bio}
        </p>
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

          <div
            className="h-12 w-12 rounded-full flex items-center justify-center mb-3"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-fg)',
            }}
          >
            <Heart className="w-5 h-5 fill-current" />
          </div>
          <h3 className="text-base font-bold mb-1">Thank you for the {giftLabelDisplay.toLowerCase()}!</h3>
          <p
            className="text-xs leading-relaxed max-w-xs mb-4"
            style={{ color: 'var(--text-secondary)' }}
          >
            {config.thankYouMessage || 'Thank you so much for your support!'}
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
                let spanClass = 'col-span-3 sm:col-span-2'
                if (count === 4) {
                  spanClass = 'col-span-3'
                } else if (count === 5) {
                  spanClass = idx < 3 ? 'col-span-3 sm:col-span-2' : 'col-span-3'
                } else if (count === 3 && idx === 2) {
                  spanClass = 'col-span-6 sm:col-span-2'
                }

                return (
                  <div key={`${tier.name}-${idx}`} className={`${spanClass} relative`}>
                    {/* Floating Full-Text Tooltip on Hover or Long-Press */}
                    {isTooltipOpen && (
                      <div
                        role="tooltip"
                        className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-40 w-48 max-w-[220px] p-2.5 rounded-xl text-center shadow-lg"
                        style={{
                          backgroundColor: 'var(--bg-card)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-color)',
                          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.22)',
                        }}
                      >
                        <div className="flex items-center justify-center gap-1.5 font-semibold text-xs">
                          <span>{tier.icon || '🎁'}</span>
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
                        backgroundColor: isSelected ? 'var(--accent)' : 'var(--bg-muted)',
                        color: isSelected ? 'var(--accent-fg)' : 'var(--text-primary)',
                        border: `1.5px solid ${isSelected ? 'var(--accent)' : 'var(--border-color)'}`,
                      }}
                    >
                      {/* Top: Large full-height logo on left, Amount + Tagline on right */}
                      <div className="flex items-center gap-2.5 w-full min-w-0 flex-1">
                        <span className="text-[2.35rem] leading-none select-none shrink-0 flex items-center justify-center">
                          {tier.icon || '🎁'}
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
                            isSelected ? 'rgba(255,255,255,0.22)' : 'var(--border-color)'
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
              <input
                type="text"
                placeholder="Add a note..."
                maxLength={50}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="px-2.5 py-1.5 text-xs outline-none"
                style={{
                  borderRadius: `${controlRadius}px`,
                  backgroundColor: 'var(--bg-input)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
          </div>

          {/* QR Code Display + Clickable UPI ID with Inline Copy Button */}
          <div
            className="flex flex-col items-center justify-center p-4 mb-4"
            style={{
              borderRadius: `${innerRadius}px`,
              backgroundColor: 'var(--bg-muted)',
              border: '1px solid var(--border-color)',
            }}
          >
            <div ref={qrWrapperRef} className="bg-white p-2.5 rounded-xl shadow-xs">
              <QRCodeCanvas
                value={upiUri}
                size={compact ? 160 : 176}
                fgColor={themeObj.qrFg}
                bgColor="#ffffff"
                level="M"
                includeMargin={false}
              />
            </div>

            <div
              className="mt-3 inline-flex items-center max-w-full rounded-full overflow-hidden"
              style={{
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
              }}
            >
              <a
                href={upiUri}
                title={`Tap to pay ₹${activeAmount} via your UPI app`}
                className="inline-flex items-center gap-1 pl-3.5 pr-2.5 py-1.5 text-xs font-mono font-medium tracking-tight truncate hover:opacity-80 transition-opacity"
                style={{ color: 'var(--text-primary)' }}
              >
                <span className="truncate">{config.upiId || 'yourname@upi'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-65" />
              </a>
              <button
                type="button"
                onClick={handleCopyUpi}
                aria-label="Copy UPI ID"
                title={copied ? 'Copied!' : 'Copy UPI ID'}
                className="inline-flex items-center justify-center px-2.5 py-1.5 cursor-pointer hover:opacity-80 transition-opacity shrink-0"
                style={{
                  borderLeft: '1px solid var(--border-color)',
                  color: copied ? 'var(--success-bg)' : 'var(--text-secondary)',
                }}
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <p
              className="text-[11px] mt-1.5 text-center font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              Scan or tap UPI ID to pay via GPay, PhonePe, Paytm •{' '}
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
                backgroundColor: 'var(--accent)',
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
        className="mt-4 pt-3 text-center text-[11px] flex items-center justify-center gap-1.5"
        style={{
          borderTop: '1px solid var(--border-color)',
          color: 'var(--text-secondary)',
        }}
      >
        <span>100% Free • 0% Platform Fee • Direct UPI</span>
      </div>
    </div>
  )
}
