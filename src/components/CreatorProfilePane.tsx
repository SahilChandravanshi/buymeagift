import { useEffect, useState } from 'react'
import { ArrowUpRight, Gift, Github, Globe, Instagram, Pin, Youtube } from 'lucide-react'
import { AVATAR_BG_COLORS, DEFAULT_AVATAR, GiftConfig, normalizeUrl } from '@/lib/config'
import { CustomAvatar } from '@/components/CustomAvatar'
import { BrandVisual } from '@/components/BrandVisual'

interface CreatorProfilePaneProps {
  config: GiftConfig
  section?: 'all' | 'header' | 'projects'
}

function XLogoIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function isImageUrl(val: string): boolean {
  return /^(https?:\/\/|data:image\/)/i.test(val.trim())
}

export function CreatorProfilePane({ config, section = 'all' }: CreatorProfilePaneProps) {
  const [avatarError, setAvatarError] = useState(false)

  const avatarMode = config.avatar?.mode ?? (config.avatarUrl ? 'photo' : 'initials')
  const avatarImgSrc = avatarMode === 'photo' ? config.avatarUrl : ''

  useEffect(() => {
    setAvatarError(false)
  }, [avatarImgSrc, avatarMode])

  const cardRadius = Math.max(0, Math.min(28, config.borderRadius ?? 16))
  const innerRadius = Math.round(cardRadius * 0.65)
  const avatarFrameRadius =
    config.avatar?.frameShape === 'square' ? `${innerRadius}px` : '9999px'

  const displayName = config.name.trim() || 'Your Name'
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

  const socialItems = [
    { key: 'github', url: normalizeUrl(config.socials.github), icon: Github, label: 'GitHub' },
    { key: 'twitter', url: normalizeUrl(config.socials.twitter), icon: XLogoIcon, label: 'X' },
    { key: 'instagram', url: normalizeUrl(config.socials.instagram), icon: Instagram, label: 'Instagram' },
    { key: 'youtube', url: normalizeUrl(config.socials.youtube), icon: Youtube, label: 'YouTube' },
    { key: 'website', url: normalizeUrl(config.socials.website), icon: Globe, label: 'Website' },
  ].filter((item) => Boolean(item.url))

  const sortedShowcase = [
    ...config.showcase.filter((item) => item.pinned),
    ...config.showcase.filter((item) => !item.pinned),
  ]

  const showHeader = section === 'all' || section === 'header'
  const showProjects = section === 'all' || section === 'projects'

  return (
    <div className="w-full space-y-6">
      {showHeader && (
        <>
      {/* Header: Avatar + Name + Headline */}
      <div className="flex items-start gap-4 sm:gap-5">
        {avatarMode === 'avatar' ? (
          <div
            className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden flex items-center justify-center shadow-xs"
            style={{
              borderRadius: avatarFrameRadius,
              border: '1.5px solid var(--border-color)',
            }}
          >
            <CustomAvatar avatar={config.avatar ?? DEFAULT_AVATAR} size={112} className="w-full h-full" />
          </div>
        ) : avatarImgSrc && !avatarError ? (
          <img
            src={avatarImgSrc}
            alt={displayName}
            onError={() => setAvatarError(true)}
            className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 object-cover shadow-xs"
            style={{
              borderRadius: avatarFrameRadius,
              border: '1.5px solid var(--border-color)',
              backgroundColor: 'var(--bg-muted)',
            }}
          />
        ) : (
          <div
            className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 flex items-center justify-center font-bold text-2xl sm:text-3xl tracking-wide shadow-xs"
            style={{
              borderRadius: avatarFrameRadius,
              backgroundColor: customInitialsBg || 'var(--accent)',
              color: customInitialsBg ? customInitialsFg : 'var(--accent-fg)',
              border: '1.5px solid var(--border-color)',
            }}
          >
            {initials || <Gift className="w-7 h-7" />}
          </div>
        )}

        <div className="min-w-0 pt-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
            {displayName}
          </h1>
          {config.bio && (
            <p
              className="mt-1.5 text-sm sm:text-base leading-relaxed break-words whitespace-pre-line line-clamp-3"
              style={{ color: 'var(--text-secondary)' }}
            >
              {config.bio}
            </p>
          )}
        </div>
      </div>

      {/* Social Links Row */}
      {socialItems.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {socialItems.map((s) => {
            const Icon = s.icon
            return (
              <a
                key={s.key}
                href={s.url!}
                target="_blank"
                rel="noreferrer"
                title={s.label}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-opacity hover:opacity-100 opacity-85"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <Icon className="w-4 h-4" />
                <span>{s.label}</span>
              </a>
            )
          })}
        </div>
      )}

      {/* Optional About Paragraph */}
      {config.about && (
        <p
          className="text-sm sm:text-base leading-relaxed whitespace-pre-line"
          style={{ color: 'var(--text-primary)' }}
        >
          {config.about}
        </p>
      )}

        </>
      )}

      {/* Showcase Section ("Things I Make") */}
      {showProjects && sortedShowcase.length > 0 && (
        <div className={section === 'all' ? 'space-y-1 pt-2' : ''}>
          {section === 'all' && (
            <div
              className="pb-2 text-xs font-semibold uppercase tracking-widest"
              style={{
                color: 'var(--text-secondary)',
                borderBottom: '1px solid var(--border-color)',
              }}
            >
              {config.showcaseHeading.trim() || 'Things I Make'}
            </div>
          )}

          <div>
            {sortedShowcase.map((item, idx) => {
              const linkUrl = normalizeUrl(item.url)
              const hasPhoto = isImageUrl(item.icon)
              const isLast = idx === sortedShowcase.length - 1

              return (
                <div
                  key={`${item.title}-${idx}`}
                  className="flex items-stretch gap-4 py-4"
                  style={{
                    borderBottom: isLast ? 'none' : '1px solid var(--border-color)',
                  }}
                >
                  <div className={`${hasPhoto ? 'w-2/3' : 'w-full'} min-w-0 flex flex-col justify-start`}>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        {item.pinned && (
                          <span
                            title="Pinned project"
                            className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold shrink-0"
                            style={{
                              backgroundColor: 'var(--bg-muted)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            <Pin className="w-2.5 h-2.5" />
                            Pinned
                          </span>
                        )}
                        <h3 className="font-semibold text-sm sm:text-base leading-snug truncate">
                          {item.title || 'Untitled Project'}
                        </h3>
                      </div>
                      {linkUrl && (
                        <a
                          href={linkUrl}
                          target="_blank"
                          rel="noreferrer"
                          title={`Open ${item.title || 'project'}`}
                          aria-label={`Open ${item.title || 'project'}`}
                          className="p-1 -mr-1 shrink-0 opacity-65 hover:opacity-100 transition-opacity"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    {item.description && (
                      <p
                        className="mt-1.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {item.description}
                      </p>
                    )}
                  </div>

                  {hasPhoto && (
                    <div
                      className="w-1/3 shrink-0 self-stretch relative overflow-hidden select-none min-h-24"
                      style={{
                        backgroundColor: 'var(--bg-muted)',
                        borderRadius: `${innerRadius}px`,
                      }}
                    >
                      <img
                        src={item.icon.trim()}
                        alt={item.title}
                        onError={(e) => {
                          ;(e.currentTarget.parentElement as HTMLElement | null)?.setAttribute(
                            'style',
                            'display:none'
                          )
                        }}
                        className="w-full h-full object-cover block"
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {showProjects && sortedShowcase.length === 0 && section === 'projects' && (
        <div
          className="py-8 flex flex-col items-center justify-center text-center text-xs"
          style={{ color: 'var(--text-secondary)' }}
        >
          <BrandVisual variant="empty-projects" size={44} className="mb-2" />
          <span>No projects added yet.</span>
        </div>
      )}
    </div>
  )
}
