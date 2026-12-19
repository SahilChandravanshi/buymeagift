import { useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  Check,
  Code2,
  Copy,
  FolderInput,
  Image as ImageIcon,
  LayoutGrid,
  IndianRupee,
  Link2,
  Palette,
  MessageSquareHeart,
  Pin,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  UserCircle2,
  X,
} from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { GiftCard } from '@/components/GiftCard'
import { CreatorProfilePane } from '@/components/CreatorProfilePane'
import { CustomAvatar } from '@/components/CustomAvatar'
import { AvatarStudioModal } from '@/components/AvatarStudioModal'
import { GiftIcon } from '@/components/GiftIcon'
import { BrandVisual } from '@/components/BrandVisual'
import {
  AVATAR_BG_COLORS,
  AvatarConfig,
  clampBio,
  decodeConfig,
  DEFAULT_AVATAR,
  DEFAULT_CONFIG,
  encodeConfig,
  extractEncodedFromInput,
  GiftConfig,
  GiftTier,
  isValidUpiId,
  DEFAULT_RADIUS,
  MAX_BIO_CHARS,
  MAX_BIO_LINES,
  MAX_RADIUS,
  MAX_SHOWCASE_DESC_CHARS,
  MAX_SHOWCASE_DESC_WORDS,
  MAX_PINNED_SHOWCASE,
  MAX_SHOWCASE_ITEMS,
  MAX_TIERS,
  MIN_RADIUS,
  PageLayout,
  SAMPLE_SHOWCASE_ITEMS,
  ShowcaseItem,
  MIN_TIERS,
  SocialLinks,
  STARTER_PACKS,
  THEMES,
  WidgetThemeId,
} from '@/lib/config'
import { ALL_GIFT_ICONS, DEFAULT_GIFT_ICON, GIFT_ICON_CATEGORIES, GiftIconStyle } from '@/lib/giftIcons'
import { useTheme } from '@/context/ThemeContext'

export function BuilderPage() {
  const { mode } = useTheme()
  const [widgetTheme, setWidgetTheme] = useState<WidgetThemeId>('auto')
  const [previewTarget, setPreviewTarget] = useState<'brand' | 'widget'>('brand')
  const [config, setConfig] = useState<Omit<GiftConfig, 'theme'>>({
    name: '',
    bio: DEFAULT_CONFIG.bio,
    upiId: '',
    avatarUrl: DEFAULT_CONFIG.avatarUrl,
    avatar: DEFAULT_CONFIG.avatar,
    borderRadius: DEFAULT_CONFIG.borderRadius,
    iconStyle: DEFAULT_CONFIG.iconStyle,
    giftLabel: DEFAULT_CONFIG.giftLabel,
    thankYouMessage: DEFAULT_CONFIG.thankYouMessage,
    tiers: DEFAULT_CONFIG.tiers,
    socials: DEFAULT_CONFIG.socials,
    layout: DEFAULT_CONFIG.layout,
    about: DEFAULT_CONFIG.about,
    showcaseHeading: DEFAULT_CONFIG.showcaseHeading,
    showcase: DEFAULT_CONFIG.showcase,
  })

  const [activePackId, setActivePackId] = useState<string>('gifts')
  const [avatarModalOpen, setAvatarModalOpen] = useState(false)
  const [openIconPickerIdx, setOpenIconPickerIdx] = useState<number | null>(null)
  const [iconSearch, setIconSearch] = useState('')
  const [showcaseSearch, setShowcaseSearch] = useState('')
  const [activeTab, setActiveTab] = useState<'link' | 'embed' | 'floating'>('link')
  const [previewPane, setPreviewPane] = useState<'card' | 'left'>('card')
  const [copiedKey, setCopiedKey] = useState<'link' | 'compact-link' | 'creator-link' | 'embed' | 'floating' | null>(null)

  const [showLoader, setShowLoader] = useState(false)
  const [loadInput, setLoadInput] = useState('')
  const [loadStatus, setLoadStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const fullConfig: GiftConfig = useMemo(
    () => ({
      ...config,
      theme: widgetTheme,
    }),
    [config, widgetTheme]
  )

  const searchedIcons = useMemo(() => {
    const q = iconSearch.trim().toLowerCase()
    if (!q) return []
    return ALL_GIFT_ICONS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.id.includes(q)
    )
  }, [iconSearch])

  const compactEncoded = useMemo(
    () => encodeConfig({ ...fullConfig, layout: 'card' }),
    [fullConfig]
  )
  const creatorEncoded = useMemo(
    () => encodeConfig({ ...fullConfig, layout: 'creator' }),
    [fullConfig]
  )
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const compactShareUrl = `${origin}/p?d=${compactEncoded}`
  const creatorShareUrl = `${origin}/p?d=${creatorEncoded}`
  const embedUrl = `${origin}/embed?d=${compactEncoded}`

  const iframeSnippet = `<iframe src="${embedUrl}" width="460" height="720" style="border:none; border-radius:${config.borderRadius}px; max-width:100%;" loading="lazy"></iframe>`

  const floatingSnippet = `<!-- Buy Me a Gift Floating Button -->
<button id="bmag-btn" onclick="document.getElementById('bmag-modal').style.display='flex'" style="position:fixed;bottom:20px;right:20px;z-index:9998;display:inline-flex;align-items:center;gap:8px;background:#18181b;color:#fff;border:none;border-radius:999px;padding:10px 18px 10px 13px;font:600 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.22);"><svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true" style="display:block;flex-shrink:0;"><path d="M47.2 16.8A21.5 21.5 0 1 0 53.4 33.5H45.5" fill="none" stroke="#ffffff" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 23.2c-3.6-5.6-9.2-4.4-7.6-.6 1 2.2 4.8 1.8 7.6 1.2z" fill="#f25c36"/><path d="M32 23.2c3.6-5.6 9.2-4.4 7.6-.6-1 2.2-4.8 1.8-7.6 1.2z" fill="#ff7348"/><rect x="20.2" y="23.8" width="9.8" height="5.4" rx="1.8" fill="#f25c36"/><rect x="34" y="23.8" width="9.8" height="5.4" rx="1.8" fill="#ff7348"/><rect x="21.6" y="30.8" width="8.4" height="12.6" rx="2" fill="#e84d27"/><rect x="34" y="30.8" width="8.4" height="12.6" rx="2" fill="#f25c36"/><rect x="30.8" y="23.8" width="2.4" height="19.6" rx="1.2" fill="#ffa07a"/></svg>Buy me a ${config.giftLabel || 'Gift'}</button>
<div id="bmag-modal" onclick="if(event.target===this)this.style.display='none'" style="display:none;position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.55);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:16px;">
  <iframe src="${embedUrl}" width="460" height="720" style="border:none;border-radius:${config.borderRadius}px;max-width:100%;max-height:92vh;background:transparent;"></iframe>
</div>`

  const upiValid = config.upiId.trim() === '' || isValidUpiId(config.upiId)
  const canAddTier = config.tiers.length < MAX_TIERS
  const canRemoveTier = config.tiers.length > MIN_TIERS

  const applyStarterPack = (packId: string) => {
    const pack = STARTER_PACKS.find((p) => p.id === packId)
    if (!pack) return
    setActivePackId(pack.id)
    setConfig((prev) => ({
      ...prev,
      giftLabel: pack.giftLabel,
      tiers: pack.tiers.map((t) => ({ ...t })),
    }))
    setOpenIconPickerIdx(null)
  }

  const updateTier = (index: number, patch: Partial<GiftTier>) => {
    setConfig((prev) => {
      const next = [...prev.tiers]
      next[index] = { ...next[index], ...patch }
      return { ...prev, tiers: next }
    })
  }

  const addTier = () => {
    if (!canAddTier) return
    setConfig((prev) => {
      const lastAmt = prev.tiers[prev.tiers.length - 1]?.amount ?? 100
      const nextAmt = lastAmt < 100 ? 150 : lastAmt < 500 ? lastAmt + 150 : lastAmt + 500
      return {
        ...prev,
        tiers: [
          ...prev.tiers,
          {
            icon: DEFAULT_GIFT_ICON,
            name: 'Special Gift',
            tagline: 'Extra appreciation',
            amount: Math.min(100000, nextAmt),
          },
        ],
      }
    })
  }

  const removeTier = (index: number) => {
    if (!canRemoveTier) return
    setConfig((prev) => ({
      ...prev,
      tiers: prev.tiers.filter((_, i) => i !== index),
    }))
    setOpenIconPickerIdx(null)
  }

  const updateAvatar = (patch: Partial<AvatarConfig>) => {
    setConfig((prev) => ({
      ...prev,
      avatar: { ...prev.avatar, ...patch },
    }))
  }

  const updateSocial = (key: keyof SocialLinks, value: string) => {
    setConfig((prev) => ({
      ...prev,
      socials: { ...prev.socials, [key]: value },
    }))
  }

  const countWords = (text: string): number => {
    const trimmed = text.trim()
    return trimmed ? trimmed.split(/\s+/).length : 0
  }

  const addShowcaseItem = () => {
    if (config.showcase.length >= MAX_SHOWCASE_ITEMS) return
    setConfig((prev) => ({
      ...prev,
      showcase: [
        ...prev.showcase,
        { icon: '', title: '', description: '', url: '' },
      ],
    }))
  }

  const updateShowcaseItem = (index: number, patch: Partial<ShowcaseItem>) => {
    setConfig((prev) => {
      const next = [...prev.showcase]
      next[index] = { ...next[index], ...patch }
      return { ...prev, showcase: next }
    })
  }

  const removeShowcaseItem = (index: number) => {
    setConfig((prev) => ({
      ...prev,
      showcase: prev.showcase.filter((_, i) => i !== index),
    }))
  }

  const moveShowcaseItem = (index: number, direction: -1 | 1) => {
    setConfig((prev) => {
      const target = index + direction
      if (target < 0 || target >= prev.showcase.length) return prev
      const next = [...prev.showcase]
      const [moved] = next.splice(index, 1)
      next.splice(target, 0, moved)
      return { ...prev, showcase: next }
    })
  }

  const pinnedShowcaseCount = config.showcase.filter((item) => item.pinned).length

  const filteredShowcaseEntries = useMemo(() => {
    const q = showcaseSearch.trim().toLowerCase()
    return config.showcase
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        if (!q) return true
        return (
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.url.toLowerCase().includes(q)
        )
      })
  }, [config.showcase, showcaseSearch])

  const togglePinShowcaseItem = (index: number) => {
    setConfig((prev) => {
      const current = prev.showcase[index]
      if (!current) return prev
      const currentPinnedCount = prev.showcase.filter((item) => item.pinned).length
      if (!current.pinned && currentPinnedCount >= MAX_PINNED_SHOWCASE) return prev
      const next = [...prev.showcase]
      next[index] = { ...current, pinned: !current.pinned }
      return { ...prev, showcase: next }
    })
  }

  const loadSampleShowcase = () => {
    setConfig((prev) => ({
      ...prev,
      about:
        prev.about ||
        'I build open-source tools and share practical guides. If something here helped you, a gift is a lovely way to say thanks.',
      showcaseHeading: prev.showcaseHeading || 'Things I Make',
      showcase: SAMPLE_SHOWCASE_ITEMS.map((item) => ({ ...item })),
    }))
  }

  const handleLoadExisting = () => {
    const raw = extractEncodedFromInput(loadInput)
    const parsed = decodeConfig(raw)
    if (!parsed) {
      setLoadStatus('error')
      return
    }
    setConfig({
      name: parsed.name,
      bio: parsed.bio,
      upiId: parsed.upiId,
      avatarUrl: parsed.avatarUrl,
      avatar: parsed.avatar ?? DEFAULT_AVATAR,
      borderRadius: parsed.borderRadius ?? DEFAULT_RADIUS,
      iconStyle: parsed.iconStyle ?? '3d',
      giftLabel: parsed.giftLabel,
      thankYouMessage: parsed.thankYouMessage,
      tiers: parsed.tiers,
      socials: parsed.socials,
      layout: parsed.layout ?? 'card',
      about: parsed.about ?? '',
      showcaseHeading: parsed.showcaseHeading ?? 'Things I Make',
      showcase: parsed.showcase ?? [],
    })
    setWidgetTheme(parsed.theme)
    setActivePackId('')
    setLoadStatus('success')
    setTimeout(() => {
      setShowLoader(false)
      setLoadInput('')
      setLoadStatus('idle')
    }, 900)
  }

  const copyText = async (text: string, key: 'link' | 'compact-link' | 'creator-link' | 'embed' | 'floating') => {
    await navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  const activeWidgetThemeObj =
    widgetTheme === 'auto' ? undefined : THEMES.find((t) => t.id === widgetTheme)
  const activeWidgetThemeName = activeWidgetThemeObj?.name ?? 'Match Brand (Auto)'
  const resolvedPreviewWidgetTheme =
    widgetTheme === 'auto' ? (mode === 'dark' ? 'brand-dark' : 'brand-light') : widgetTheme

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-page)',
        backgroundImage: 'var(--bg-page-glow)',
        color: 'var(--text-primary)',
      }}
    >
      <Navbar compactPreviewUrl={compactShareUrl} creatorPreviewUrl={creatorShareUrl} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Compact Header + Edit Existing Link Toggle */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BrandVisual variant="mark" size={38} className="hidden sm:inline-block" />
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                Customize your UPI gift page
              </h1>
              <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                Pick a starter pack, customize your gift ladder, and style embedded widgets under
                Share &amp; Embed.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowLoader((prev) => !prev)
              setLoadStatus('idle')
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-opacity hover:opacity-85 cursor-pointer self-start sm:self-auto"
            style={{
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
            }}
          >
            <FolderInput className="w-3.5 h-3.5" />
            Edit Existing Link
          </button>
        </div>

        {/* Collapsible "Load Existing Link" Bar */}
        {showLoader && (
          <div
            className="mb-4 p-3 rounded-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div
              className="hidden sm:flex h-8 w-8 rounded-lg items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--bg-muted)',
                color: 'var(--text-primary)',
              }}
            >
              <FolderInput className="w-4 h-4 opacity-80" />
            </div>
            <input
              type="text"
              value={loadInput}
              onChange={(e) => {
                setLoadInput(e.target.value)
                setLoadStatus('idle')
              }}
              placeholder="Paste your existing /p?d=... or /embed?d=... link here"
              className="flex-1 px-3 py-1.5 rounded-lg text-xs font-mono outline-none"
              style={{
                backgroundColor: 'var(--bg-input)',
                border: `1px solid ${loadStatus === 'error' ? '#ef4444' : 'var(--border-color)'}`,
                color: 'var(--text-primary)',
              }}
            />
            <button
              type="button"
              onClick={handleLoadExisting}
              className="px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer shrink-0"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-fg)',
              }}
            >
              {loadStatus === 'success' ? 'Loaded!' : 'Load into Builder'}
            </button>
            {loadStatus === 'error' && (
              <span className="text-xs text-red-500">Invalid link format.</span>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
          {/* Left: Compact Builder Form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Section 1: Creator Profile & UPI */}
            <section
              className="p-5 sm:p-6 rounded-2xl space-y-5"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <UserCircle2 className="w-4 h-4 opacity-75" />
                  <h2 className="text-sm font-semibold">Profile &amp; Getting Paid</h2>
                </div>

                {/* Page Layout Toggle */}
                <div
                  className="inline-flex items-center p-0.5 rounded-lg"
                  style={{
                    backgroundColor: 'var(--bg-muted)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  {(
                    [
                      { id: 'card', label: 'Compact Card' },
                      { id: 'creator', label: 'Creator Page (2-Col)' },
                    ] as { id: PageLayout; label: string }[]
                  ).map((opt) => {
                    const active = config.layout === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setConfig((prev) => ({ ...prev, layout: opt.id }))
                          if (opt.id === 'card') setPreviewPane('card')
                        }}
                        className="px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer"
                        style={{
                          backgroundColor: active ? 'var(--accent)' : 'transparent',
                          color: active ? 'var(--accent-fg)' : 'var(--text-secondary)',
                        }}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1 opacity-80">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={config.name}
                    onChange={(e) => setConfig({ ...config, name: e.target.value })}
                    placeholder="Your Name"
                    className="w-full px-2.5 py-1.5 rounded-lg text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1 opacity-80">
                    Gift Label
                  </label>
                  <input
                    type="text"
                    value={config.giftLabel}
                    onChange={(e) => setConfig({ ...config, giftLabel: e.target.value })}
                    placeholder="Gift, Chai, Coffee..."
                    className="w-full px-2.5 py-1.5 rounded-lg text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1 opacity-80">
                    Your UPI ID
                  </label>
                  <input
                    type="text"
                    value={config.upiId}
                    onChange={(e) => setConfig({ ...config, upiId: e.target.value })}
                    placeholder="yourname@upi"
                    className="w-full px-2.5 py-1.5 rounded-lg text-xs font-mono outline-none"
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      border: `1px solid ${upiValid ? 'var(--border-color)' : '#ef4444'}`,
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
              </div>

              {/* Profile Picture & Avatar Popup Trigger */}
              <div
                className="p-3.5 rounded-xl flex flex-wrap items-center justify-between gap-3"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="h-12 w-12 overflow-hidden shrink-0 flex items-center justify-center transition-all"
                    style={{
                      borderRadius:
                        config.avatar.frameShape === 'square'
                          ? `${Math.round(config.borderRadius * 0.65)}px`
                          : '9999px',
                      border: '1.5px solid var(--border-color)',
                      backgroundColor: 'var(--bg-card)',
                    }}
                  >
                    {config.avatar.mode === 'avatar' ? (
                      <CustomAvatar avatar={config.avatar} size={48} />
                    ) : config.avatar.mode === 'photo' && config.avatarUrl ? (
                      <img src={config.avatarUrl} alt={config.name} className="h-full w-full object-cover" />
                    ) : (
                      <span
                        className="h-full w-full flex items-center justify-center text-xs font-bold"
                        style={{
                          backgroundColor:
                            AVATAR_BG_COLORS.find((c) => c.id === config.avatar.bgColor)?.hex ||
                            'var(--accent)',
                          color:
                            config.avatar.bgColor === 'theme'
                              ? 'var(--accent-fg)'
                              : config.avatar.bgColor === '27272a'
                                ? '#ffffff'
                                : '#18181b',
                        }}
                      >
                        {(config.name.trim() || 'Your Name')
                          .split(' ')
                          .filter(Boolean)
                          .map((n) => n[0])
                          .join('')
                          .toUpperCase()
                          .slice(0, 2)}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold flex items-center gap-1.5">
                      <ImageIcon className="w-3.5 h-3.5 opacity-75" />
                      Profile Picture &amp; Avatar
                    </div>
                    <p className="text-[11px] mt-0.5 truncate" style={{ color: 'var(--text-secondary)' }}>
                      {config.avatar.mode === 'avatar'
                        ? `Custom ${config.avatar.gender === 'female' ? 'Female' : 'Male'} Avatar`
                        : config.avatar.mode === 'photo'
                          ? 'Custom Photo'
                          : 'Initials Badge'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setAvatarModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer shrink-0"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-fg)',
                  }}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Customize Avatar / Photo
                </button>
              </div>

              {!upiValid && (
                <p className="text-[11px] text-red-500">
                  Use a valid UPI ID format like yourname@okaxis or yourname@upi
                </p>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider opacity-80">
                    Short Bio{' '}
                    <span className="normal-case font-normal opacity-60">
                      (max {MAX_BIO_LINES} lines)
                    </span>
                  </label>
                  <span
                    className="text-[10px] font-mono"
                    style={{
                      color:
                        config.bio.length >= MAX_BIO_CHARS
                          ? '#ef4444'
                          : 'var(--text-secondary)',
                    }}
                  >
                    {config.bio.length}/{MAX_BIO_CHARS}
                  </span>
                </div>
                <textarea
                  rows={3}
                  maxLength={MAX_BIO_CHARS}
                  value={config.bio}
                  onChange={(e) =>
                    setConfig({ ...config, bio: clampBio(e.target.value) })
                  }
                  onInput={(e) => {
                    const el = e.currentTarget
                    el.style.height = 'auto'
                    el.style.height = `${el.scrollHeight}px`
                  }}
                  placeholder="Optional short bio (max 3 lines)..."
                  className="w-full px-2.5 py-1.5 rounded-lg text-xs leading-relaxed outline-none resize-none overflow-hidden"
                  style={{
                    backgroundColor: 'var(--bg-input)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>

              {/* Optional Social Proof Links */}
              <div className="pt-4" style={{ borderTop: '1px solid var(--border-color)' }}>
                <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1.5 opacity-80">
                  Social Proof Links{' '}
                  <span className="normal-case font-normal opacity-60">(optional)</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                  <input
                    type="text"
                    value={config.socials.github ?? ''}
                    onChange={(e) => updateSocial('github', e.target.value)}
                    placeholder="github.com/..."
                    className="px-2.5 py-1.5 rounded-lg text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <input
                    type="text"
                    value={config.socials.twitter ?? ''}
                    onChange={(e) => updateSocial('twitter', e.target.value)}
                    placeholder="x.com/..."
                    className="px-2.5 py-1.5 rounded-lg text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <input
                    type="text"
                    value={config.socials.instagram ?? ''}
                    onChange={(e) => updateSocial('instagram', e.target.value)}
                    placeholder="instagram.com/..."
                    className="px-2.5 py-1.5 rounded-lg text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <input
                    type="text"
                    value={config.socials.youtube ?? ''}
                    onChange={(e) => updateSocial('youtube', e.target.value)}
                    placeholder="youtube.com/@..."
                    className="px-2.5 py-1.5 rounded-lg text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <input
                    type="text"
                    value={config.socials.website ?? ''}
                    onChange={(e) => updateSocial('website', e.target.value)}
                    placeholder="website.com"
                    className="col-span-2 sm:col-span-1 px-2.5 py-1.5 rounded-lg text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
              </div>
              {/* Widget Border Roundness */}
              <div className="pt-4" style={{ borderTop: '1px solid var(--border-color)' }}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label className="text-[11px] font-semibold uppercase tracking-wider opacity-80">
                    Widget Border Roundness
                  </label>
                  <div className="flex items-center gap-1">
                    {[
                      { label: 'Sharp', val: 0 },
                      { label: 'Subtle', val: 8 },
                      { label: 'Medium', val: 16 },
                      { label: 'Soft', val: 22 },
                      { label: 'Max', val: 28 },
                    ].map((preset) => {
                      const active = config.borderRadius === preset.val
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setConfig({ ...config, borderRadius: preset.val })}
                          className="px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer"
                          style={{
                            backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                            color: active ? 'var(--accent-fg)' : 'var(--text-secondary)',
                          }}
                        >
                          {preset.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={MIN_RADIUS}
                    max={MAX_RADIUS}
                    step={1}
                    value={config.borderRadius}
                    onChange={(e) =>
                      setConfig({ ...config, borderRadius: Number(e.target.value) })
                    }
                    className="flex-1 h-1.5 rounded-lg cursor-pointer accent-current"
                    style={{ color: 'var(--accent)' }}
                  />
                  <span
                    className="w-12 text-right text-xs font-mono font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {config.borderRadius}px
                  </span>
                </div>
              </div>
            </section>

            {/* Optional Section: Creator Page Left Column (About & Things I Make) */}
            {config.layout === 'creator' && (
              <section
                className="p-5 sm:p-6 rounded-2xl space-y-4"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-semibold flex items-center gap-1.5">
                      <LayoutGrid className="w-4 h-4 opacity-75" />
                      Creator Page Showcase (Left Column)
                    </h2>
                    <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      Shown on the left side of your public page (up to 20 projects, pin up to 3 to top). Pinned: {pinnedShowcaseCount}/{MAX_PINNED_SHOWCASE}.
                    </p>
                  </div>
                  {config.showcase.length === 0 && (
                    <button
                      type="button"
                      onClick={loadSampleShowcase}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition-opacity hover:opacity-85"
                      style={{
                        backgroundColor: 'var(--bg-muted)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      Load Sample
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1 opacity-80">
                    About / Intro Paragraph <span className="normal-case font-normal opacity-60">(optional)</span>
                  </label>
                  <textarea
                    rows={2}
                    maxLength={320}
                    value={config.about}
                    onChange={(e) => setConfig({ ...config, about: e.target.value })}
                    placeholder="Share what you build, write, or create..."
                    className="w-full px-2.5 py-1.5 rounded-lg text-xs outline-none resize-none"
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1 opacity-80">
                    Showcase Section Heading
                  </label>
                  <input
                    type="text"
                    maxLength={40}
                    value={config.showcaseHeading}
                    onChange={(e) => setConfig({ ...config, showcaseHeading: e.target.value })}
                    placeholder="Things I Make"
                    className="w-full sm:w-64 px-2.5 py-1.5 rounded-lg text-xs outline-none"
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div className="space-y-3">
                  {/* Search Created Projects */}
                  {config.showcase.length > 0 && (
                    <div
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg"
                      style={{
                        backgroundColor: 'var(--bg-input)',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      <Search className="w-3.5 h-3.5 shrink-0 opacity-60" />
                      <input
                        type="text"
                        value={showcaseSearch}
                        onChange={(e) => setShowcaseSearch(e.target.value)}
                        placeholder={`Search ${config.showcase.length} project${config.showcase.length === 1 ? '' : 's'} by title, description, or URL...`}
                        className="w-full bg-transparent text-xs outline-none"
                        style={{ color: 'var(--text-primary)' }}
                      />
                      {showcaseSearch && (
                        <button
                          type="button"
                          onClick={() => setShowcaseSearch('')}
                          className="opacity-60 hover:opacity-100 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}

                  {/* Scrollable Projects Area (shows up to ~5 projects before scrolling) */}
                  <div className="max-h-240 overflow-y-auto pr-1 space-y-2.5">
                  {config.showcase.length === 0 ? (
                    <div
                      className="py-5 px-4 flex flex-col items-center justify-center text-center rounded-xl"
                      style={{
                        backgroundColor: 'var(--bg-muted)',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      <BrandVisual variant="empty-projects" size={44} className="mb-2" />
                      <p className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                        No projects added yet
                      </p>
                      <p className="text-[11px] mt-0.5">
                        Add your own projects below or load sample items to preview your Creator Page.
                      </p>
                    </div>
                  ) : filteredShowcaseEntries.length === 0 && showcaseSearch.trim() ? (
                    <div
                      className="py-5 px-4 flex flex-col items-center justify-center text-center text-xs rounded-xl"
                      style={{
                        backgroundColor: 'var(--bg-muted)',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      <BrandVisual variant="empty-search" size={42} className="mb-1.5" />
                      <span>No projects matching &ldquo;{showcaseSearch.trim()}&rdquo;.</span>
                    </div>
                  ) : null}
                  {filteredShowcaseEntries.map(({ item, idx }) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl space-y-2"
                      style={{
                        backgroundColor: 'var(--bg-muted)',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          maxLength={60}
                          value={item.title}
                          onChange={(e) => updateShowcaseItem(idx, { title: e.target.value })}
                          placeholder="Project or link title"
                          className="flex-1 min-w-0 px-2.5 py-1.5 rounded-md text-xs font-medium outline-none"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-primary)',
                          }}
                        />

                        {/* Pin Button (up to 3 pinned to top) */}
                        <button
                          type="button"
                          onClick={() => togglePinShowcaseItem(idx)}
                          disabled={!item.pinned && pinnedShowcaseCount >= MAX_PINNED_SHOWCASE}
                          title={
                            item.pinned
                              ? 'Unpin project'
                              : pinnedShowcaseCount >= MAX_PINNED_SHOWCASE
                                ? `Maximum ${MAX_PINNED_SHOWCASE} pinned projects`
                                : 'Pin to top (max 3)'
                          }
                          className="p-1.5 rounded-md transition-colors cursor-pointer shrink-0 disabled:opacity-25 disabled:cursor-not-allowed"
                          style={{
                            backgroundColor: item.pinned ? 'var(--accent)' : 'var(--bg-card)',
                            color: item.pinned ? 'var(--accent-fg)' : 'var(--text-primary)',
                            border: `1px solid ${item.pinned ? 'var(--accent)' : 'var(--border-color)'}`,
                          }}
                        >
                          <Pin className="w-3.5 h-3.5" />
                        </button>

                        {/* Move Up */}
                        <button
                          type="button"
                          onClick={() => moveShowcaseItem(idx, -1)}
                          disabled={idx === 0}
                          title="Move up"
                          className="p-1.5 rounded-md opacity-70 hover:opacity-100 disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer shrink-0"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>

                        {/* Move Down */}
                        <button
                          type="button"
                          onClick={() => moveShowcaseItem(idx, 1)}
                          disabled={idx === config.showcase.length - 1}
                          title="Move down"
                          className="p-1.5 rounded-md opacity-70 hover:opacity-100 disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer shrink-0"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>

                        {/* Remove */}
                        <button
                          type="button"
                          onClick={() => removeShowcaseItem(idx)}
                          title="Remove item"
                          className="p-1.5 rounded-md opacity-65 hover:opacity-100 cursor-pointer shrink-0"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="space-y-1">
                        <textarea
                          rows={Math.max(3, Math.ceil((item.description.length || 1) / 52))}
                          maxLength={MAX_SHOWCASE_DESC_CHARS}
                          value={item.description}
                          onChange={(e) => {
                            const next = e.target.value
                            if (countWords(next) <= MAX_SHOWCASE_DESC_WORDS) {
                              updateShowcaseItem(idx, { description: next })
                            }
                          }}
                          onInput={(e) => {
                            const el = e.currentTarget
                            el.style.height = 'auto'
                            el.style.height = `${el.scrollHeight}px`
                          }}
                          placeholder="Describe what this project or link is about..."
                          className="w-full px-2.5 py-2 rounded-md text-xs leading-relaxed outline-none resize-none overflow-hidden"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-primary)',
                          }}
                        />
                        <div className="flex justify-end">
                          <span
                            className="text-[10px] font-mono"
                            style={{
                              color:
                                countWords(item.description) >= MAX_SHOWCASE_DESC_WORDS
                                  ? '#ef4444'
                                  : 'var(--text-secondary)',
                            }}
                          >
                            {countWords(item.description)}/{MAX_SHOWCASE_DESC_WORDS} words
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="url"
                          maxLength={200}
                          value={item.url}
                          onChange={(e) => updateShowcaseItem(idx, { url: e.target.value })}
                          placeholder="Project URL (optional)"
                          className="w-full px-2.5 py-1.5 rounded-md text-xs font-mono outline-none"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-primary)',
                          }}
                        />
                        <input
                          type="url"
                          maxLength={300}
                          value={item.icon}
                          onChange={(e) => updateShowcaseItem(idx, { icon: e.target.value })}
                          placeholder="Photo URL link (optional)"
                          title="Paste a public image link (e.g. GitHub, ImgBB, Postimages)"
                          className="w-full px-2.5 py-1.5 rounded-md text-xs font-mono outline-none"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-primary)',
                          }}
                        />
                      </div>
                    </div>
                  ))}

                  </div>

                  <button
                    type="button"
                    onClick={addShowcaseItem}
                    disabled={config.showcase.length >= MAX_SHOWCASE_ITEMS}
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-opacity cursor-pointer hover:opacity-90 disabled:opacity-35 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      color: 'var(--text-primary)',
                      border: '1.5px dashed var(--border-color)',
                    }}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    {config.showcase.length < MAX_SHOWCASE_ITEMS
                      ? `Add Project / Link (${config.showcase.length}/${MAX_SHOWCASE_ITEMS})`
                      : `Maximum ${MAX_SHOWCASE_ITEMS} Items Reached`}
                  </button>
                </div>
              </section>
            )}

            {/* Section 2: The Gift Ladder + 11 Starter Packs */}
            <section
              className="p-5 sm:p-6 rounded-2xl space-y-5"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 opacity-75" />
                    The Gift Ladder
                  </h2>
                  <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    Pick a 1-click starter pack or customize ({config.tiers.length}/{MAX_TIERS}{' '}
                    tiers, min {MIN_TIERS}).
                  </p>
                </div>

                {/* 3D Clay / 2D Flat Gift Illustration Style Toggle */}
                <div
                  className="inline-flex items-center p-0.5 rounded-lg shrink-0"
                  role="group"
                  aria-label="Gift illustration style"
                  style={{
                    backgroundColor: 'var(--bg-muted)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  {(
                    [
                      { id: '3d', label: '3D Clay' },
                      { id: '2d', label: '2D Flat' },
                    ] as { id: GiftIconStyle; label: string }[]
                  ).map((opt) => {
                    const active = config.iconStyle === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setConfig((prev) => ({ ...prev, iconStyle: opt.id }))}
                        className="px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                        style={{
                          backgroundColor: active ? 'var(--accent)' : 'transparent',
                          color: active ? 'var(--accent-fg)' : 'var(--text-secondary)',
                        }}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* 1-Click Starter Packs */}
              <div>
                <div
                  className="text-[10px] font-semibold uppercase tracking-wider mb-1.5"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  1-Click Starter Packs ({STARTER_PACKS.length} Niches)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_PACKS.map((pack) => {
                    const active = activePackId === pack.id
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        onClick={() => applyStarterPack(pack.id)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-all cursor-pointer"
                        style={{
                          backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                          color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                          border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                        }}
                      >
                        <GiftIcon id={pack.icon} style={config.iconStyle} size={16} />
                        <span>{pack.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Editable Tier Rows (max 2 per row on mobile with auto-expanded odd last item, 1 row per item on desktop) */}
              <div className="grid grid-cols-2 sm:grid-cols-1 gap-2">
                {config.tiers.map((tier, idx) => {
                  const isLastOddMobile =
                    config.tiers.length % 2 === 1 && idx === config.tiers.length - 1
                  const isRightColMobile = !isLastOddMobile && idx % 2 === 1

                  return (
                    <div
                      key={idx}
                      className={`${
                        isLastOddMobile ? 'col-span-2 sm:col-span-1' : 'col-span-1'
                      } relative p-2 rounded-xl sm:rounded-lg`}
                      style={{
                        backgroundColor: 'var(--bg-muted)',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      {/* Mobile Compact 2-Column Card Layout */}
                      <div className="sm:hidden flex flex-col h-full justify-between">
                        <div className="flex items-stretch gap-1.5">
                          {/* Left: Full-height Custom Gift Icon Trigger */}
                          <button
                            type="button"
                            onClick={() =>
                              setOpenIconPickerIdx(openIconPickerIdx === idx ? null : idx)
                            }
                            title="Choose custom gift icon"
                            className={`${
                              isLastOddMobile ? 'w-14' : 'w-11'
                            } min-h-13.5 rounded-lg flex items-center justify-center cursor-pointer shrink-0 transition-transform active:scale-95`}
                            style={{
                              backgroundColor: 'var(--bg-card)',
                              border: '1px solid var(--border-color)',
                            }}
                          >
                            <GiftIcon
                              id={tier.icon}
                              style={config.iconStyle}
                              size={isLastOddMobile ? 36 : 30}
                            />
                          </button>

                          {/* Right: Editable Amount + Remove + Tagline */}
                          <div className="flex-1 min-w-0 flex flex-col justify-between gap-1">
                            <div className="flex items-center gap-1">
                              <div
                                className="flex-1 min-w-0 flex items-center gap-0.5 px-1.5 py-1 rounded-md"
                                style={{
                                  backgroundColor: 'var(--bg-card)',
                                  border: '1px solid var(--border-color)',
                                }}
                              >
                                <IndianRupee
                                  className="w-3 h-3 shrink-0"
                                  style={{ color: 'var(--text-secondary)' }}
                                />
                                <input
                                  type="number"
                                  min="1"
                                  max="100000"
                                  value={tier.amount === 0 ? '' : tier.amount}
                                  onChange={(e) =>
                                    updateTier(idx, {
                                      amount: Math.max(
                                        0,
                                        Math.min(100000, Number(e.target.value) || 0)
                                      ),
                                    })
                                  }
                                  placeholder="50"
                                  className="w-full min-w-0 bg-transparent text-xs font-bold font-mono outline-none"
                                  style={{ color: 'var(--text-primary)' }}
                                />
                              </div>

                              <button
                                type="button"
                                onClick={() => removeTier(idx)}
                                disabled={!canRemoveTier}
                                title={
                                  canRemoveTier
                                    ? 'Remove tier'
                                    : `Minimum ${MIN_TIERS} tiers required`
                                }
                                className="p-1 rounded-md opacity-65 hover:opacity-100 disabled:opacity-20 shrink-0"
                                style={{
                                  backgroundColor: 'var(--bg-card)',
                                  border: '1px solid var(--border-color)',
                                  color: 'var(--text-primary)',
                                }}
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>

                            <input
                              type="text"
                              value={tier.tagline}
                              maxLength={45}
                              onChange={(e) => updateTier(idx, { tagline: e.target.value })}
                              placeholder="Tagline..."
                              className="w-full min-w-0 px-1.5 py-1 rounded-md text-[11px] outline-none"
                              style={{
                                backgroundColor: 'var(--bg-card)',
                                border: '1px solid var(--border-color)',
                                color: 'var(--text-primary)',
                              }}
                            />
                          </div>
                        </div>

                        {/* Bottom: Centered Editable Gift Name below divider */}
                        <div
                          className="mt-1.5 pt-1.5"
                          style={{ borderTop: '1px solid var(--border-color)' }}
                        >
                          <input
                            type="text"
                            value={tier.name}
                            maxLength={28}
                            onChange={(e) => updateTier(idx, { name: e.target.value })}
                            placeholder="Gift name"
                            className="w-full px-1.5 py-1 rounded-md text-[11px] font-semibold text-center outline-none"
                            style={{
                              backgroundColor: 'var(--bg-card)',
                              border: '1px solid var(--border-color)',
                              color: 'var(--text-primary)',
                            }}
                          />
                        </div>
                      </div>

                      {/* Desktop Compact Row Layout */}
                      <div className="hidden sm:flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenIconPickerIdx(openIconPickerIdx === idx ? null : idx)
                          }
                          title="Choose custom gift icon"
                          className="h-9 w-9 rounded-md flex items-center justify-center cursor-pointer shrink-0 transition-transform hover:scale-105"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                          }}
                        >
                          <GiftIcon id={tier.icon} style={config.iconStyle} size={26} />
                        </button>

                        <input
                          type="text"
                          value={tier.name}
                          maxLength={28}
                          onChange={(e) => updateTier(idx, { name: e.target.value })}
                          placeholder="Gift name"
                          className="w-36 px-2.5 py-1.5 rounded-md text-xs font-medium outline-none"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-primary)',
                          }}
                        />

                        <input
                          type="text"
                          value={tier.tagline}
                          maxLength={45}
                          onChange={(e) => updateTier(idx, { tagline: e.target.value })}
                          placeholder="Short tagline..."
                          className="flex-1 min-w-0 px-2.5 py-1.5 rounded-md text-xs outline-none"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-primary)',
                          }}
                        />

                        <div
                          className="w-24 flex items-center gap-1 px-2 py-1.5 rounded-md shrink-0"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                          }}
                        >
                          <IndianRupee
                            className="w-3 h-3 shrink-0"
                            style={{ color: 'var(--text-secondary)' }}
                          />
                          <input
                            type="number"
                            min="1"
                            max="100000"
                            value={tier.amount === 0 ? '' : tier.amount}
                            onChange={(e) =>
                              updateTier(idx, {
                                amount: Math.max(0, Math.min(100000, Number(e.target.value) || 0)),
                              })
                            }
                            className="w-full min-w-0 bg-transparent text-xs font-semibold font-mono outline-none"
                            style={{ color: 'var(--text-primary)' }}
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => removeTier(idx)}
                          disabled={!canRemoveTier}
                          title={
                            canRemoveTier ? 'Remove tier' : `Minimum ${MIN_TIERS} tiers required`
                          }
                          className="flex p-1.5 rounded-md opacity-65 hover:opacity-100 disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer shrink-0"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Custom 3D / 2D Gift Illustration Picker Popover */}
                      {openIconPickerIdx === idx && (
                        <div
                          className={`absolute ${
                            isRightColMobile ? 'right-0 sm:left-0 sm:right-auto' : 'left-0'
                          } top-18 sm:top-11 z-40 w-[min(21rem,calc(100vw-3rem))] sm:w-96 p-3 rounded-xl`}
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                            boxShadow: '0 16px 40px rgba(0,0,0,0.28)',
                          }}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span
                              className="text-[11px] font-semibold uppercase tracking-wider truncate"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {iconSearch.trim()
                                ? `Search Results (${searchedIcons.length})`
                                : `Gift Icons (${ALL_GIFT_ICONS.length})`}
                            </span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <div
                                className="inline-flex items-center p-0.5 rounded-md"
                                style={{
                                  backgroundColor: 'var(--bg-muted)',
                                  border: '1px solid var(--border-color)',
                                }}
                              >
                                {(['3d', '2d'] as GiftIconStyle[]).map((st) => (
                                  <button
                                    key={st}
                                    type="button"
                                    onClick={() =>
                                      setConfig((prev) => ({ ...prev, iconStyle: st }))
                                    }
                                    className="px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase cursor-pointer"
                                    style={{
                                      backgroundColor:
                                        config.iconStyle === st ? 'var(--accent)' : 'transparent',
                                      color:
                                        config.iconStyle === st
                                          ? 'var(--accent-fg)'
                                          : 'var(--text-secondary)',
                                    }}
                                  >
                                    {st}
                                  </button>
                                ))}
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenIconPickerIdx(null)
                                  setIconSearch('')
                                }}
                                className="p-0.5 opacity-60 hover:opacity-100 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div
                            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg mb-2.5"
                            style={{
                              backgroundColor: 'var(--bg-input)',
                              border: '1px solid var(--border-color)',
                            }}
                          >
                            <Search className="w-3.5 h-3.5 shrink-0 opacity-60" />
                            <input
                              type="text"
                              value={iconSearch}
                              onChange={(e) => setIconSearch(e.target.value)}
                              placeholder="Search gifts (chai, perfume, attar, gem, bull, book...)"
                              className="w-full bg-transparent text-xs outline-none"
                              style={{ color: 'var(--text-primary)' }}
                            />
                            {iconSearch && (
                              <button
                                type="button"
                                onClick={() => setIconSearch('')}
                                className="opacity-60 hover:opacity-100 cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            )}
                          </div>

                          <div className="max-h-64 overflow-y-auto pr-1 space-y-3">
                            {iconSearch.trim() ? (
                              searchedIcons.length > 0 ? (
                                <div className="grid grid-cols-6 gap-1.5">
                                  {searchedIcons.map((item) => (
                                    <button
                                      key={item.id}
                                      type="button"
                                      title={`${item.label} (${item.category})`}
                                      onClick={() => {
                                        updateTier(idx, { icon: item.id })
                                        setOpenIconPickerIdx(null)
                                        setIconSearch('')
                                      }}
                                      className="h-11 rounded-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                                      style={{
                                        backgroundColor:
                                          tier.icon === item.id
                                            ? 'var(--bg-muted)'
                                            : 'transparent',
                                        border:
                                          tier.icon === item.id
                                            ? '1px solid var(--accent)'
                                            : '1px solid transparent',
                                      }}
                                    >
                                      <GiftIcon
                                        id={item.id}
                                        style={config.iconStyle}
                                        size={30}
                                      />
                                    </button>
                                  ))}
                                </div>
                              ) : (
                                <div
                                  className="py-5 flex flex-col items-center justify-center text-center text-xs"
                                  style={{ color: 'var(--text-secondary)' }}
                                >
                                  <BrandVisual variant="empty-search" size={42} className="mb-1.5" />
                                  <span>No matching gift icons found.</span>
                                </div>
                              )
                            ) : (
                              GIFT_ICON_CATEGORIES.map((cat) => (
                                <div key={cat.id}>
                                  <div
                                    className="text-[10px] font-semibold uppercase tracking-wider mb-1.5 px-0.5"
                                    style={{ color: 'var(--text-secondary)' }}
                                  >
                                    {cat.label}
                                  </div>
                                  <div className="grid grid-cols-6 gap-1.5">
                                    {cat.icons.map((item) => (
                                      <button
                                        key={item.id}
                                        type="button"
                                        title={item.label}
                                        onClick={() => {
                                          updateTier(idx, { icon: item.id })
                                          setOpenIconPickerIdx(null)
                                          setIconSearch('')
                                        }}
                                        className="h-11 rounded-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                                        style={{
                                          backgroundColor:
                                            tier.icon === item.id
                                              ? 'var(--bg-muted)'
                                              : 'transparent',
                                          border:
                                            tier.icon === item.id
                                              ? '1px solid var(--accent)'
                                              : '1px solid transparent',
                                        }}
                                      >
                                        <GiftIcon
                                          id={item.id}
                                          style={config.iconStyle}
                                          size={30}
                                        />
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}

                {/* + Add a Step Button right below the steps (up to 6) */}
                <button
                  type="button"
                  onClick={addTier}
                  disabled={!canAddTier}
                  className="col-span-2 sm:col-span-1 w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-opacity cursor-pointer hover:opacity-90 disabled:opacity-35 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: 'var(--bg-input)',
                    color: 'var(--text-primary)',
                    border: '1.5px dashed var(--border-color)',
                  }}
                >
                  <Plus className="w-3.5 h-3.5" />
                  {canAddTier
                    ? `Add a Step (${config.tiers.length}/${MAX_TIERS})`
                    : `Maximum ${MAX_TIERS} Steps Reached`}
                </button>
              </div>

              {/* Custom Thank-You Message */}
              <div className="pt-4" style={{ borderTop: '1px solid var(--border-color)' }}>
                <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider mb-1 opacity-80">
                  <MessageSquareHeart className="w-3.5 h-3.5" />
                  Thank-You Message
                </label>
                <input
                  type="text"
                  maxLength={160}
                  value={config.thankYouMessage}
                  onChange={(e) => setConfig({ ...config, thankYouMessage: e.target.value })}
                  placeholder="Thank you so much for your support!"
                  className="w-full px-2.5 py-1.5 rounded-lg text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--bg-input)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>
            </section>

            {/* Section 3: Share & Embed Output */}
            <section
              className="p-5 sm:p-6 rounded-2xl"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <BrandVisual variant="ready" size={40} />
                  <div className="min-w-0">
                    <h2 className="text-sm font-semibold leading-snug">Ready to share</h2>
                    <p className="text-[11px] truncate" style={{ color: 'var(--text-secondary)' }}>
                      Copy your page link, inline iframe widget, or floating corner button.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
                <button
                  type="button"
                  onClick={() => { setActiveTab('link'); setPreviewTarget('brand') }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor: activeTab === 'link' ? 'var(--accent)' : 'var(--bg-muted)',
                    color: activeTab === 'link' ? 'var(--accent-fg)' : 'var(--text-secondary)',
                  }}
                >
                  <Link2 className="w-3.5 h-3.5" />
                  Shareable Link
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveTab('embed'); setPreviewTarget('widget') }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor: activeTab === 'embed' ? 'var(--accent)' : 'var(--bg-muted)',
                    color: activeTab === 'embed' ? 'var(--accent-fg)' : 'var(--text-secondary)',
                  }}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  Inline Widget (iframe)
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveTab('floating'); setPreviewTarget('widget') }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor:
                      activeTab === 'floating' ? 'var(--accent)' : 'var(--bg-muted)',
                    color:
                      activeTab === 'floating' ? 'var(--accent-fg)' : 'var(--text-secondary)',
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Floating Corner Button
                </button>
              </div>

              {activeTab === 'link' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1 opacity-80">
                      Compact Card Page Link
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        readOnly
                        value={compactShareUrl}
                        className="flex-1 px-3 py-1.5 rounded-lg text-xs font-mono truncate outline-none"
                        style={{
                          backgroundColor: 'var(--bg-muted)',
                          border: '1px solid var(--border-color)',
                          color: 'var(--text-secondary)',
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => copyText(compactShareUrl, 'compact-link')}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer shrink-0"
                        style={{
                          backgroundColor: 'var(--bg-muted)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-color)',
                        }}
                      >
                        {copiedKey === 'compact-link' ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        {copiedKey === 'compact-link' ? 'Copied' : 'Copy Compact'}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1 opacity-80">
                      Creator Page (2-Column) Link
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        readOnly
                        value={creatorShareUrl}
                        className="flex-1 px-3 py-1.5 rounded-lg text-xs font-mono truncate outline-none"
                        style={{
                          backgroundColor: 'var(--bg-muted)',
                          border: '1px solid var(--border-color)',
                          color: 'var(--text-secondary)',
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => copyText(creatorShareUrl, 'creator-link')}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer shrink-0"
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-fg)',
                        }}
                      >
                        {copiedKey === 'creator-link' ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        {copiedKey === 'creator-link' ? 'Copied' : 'Copy Creator'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'embed' && (
                <div className="space-y-2">
                  <textarea
                    readOnly
                    rows={2}
                    value={iframeSnippet}
                    className="w-full px-3 py-1.5 rounded-lg text-xs font-mono resize-none outline-none"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-secondary)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => copyText(iframeSnippet, 'embed')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-fg)',
                    }}
                  >
                    {copiedKey === 'embed' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedKey === 'embed' ? 'Copied iframe Code' : 'Copy iframe Code'}
                  </button>
                </div>
              )}

              {activeTab === 'floating' && (
                <div className="space-y-2">
                  <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                    Paste before <code>&lt;/body&gt;</code> on any website to add a floating corner
                    button.
                  </p>
                  <textarea
                    readOnly
                    rows={4}
                    value={floatingSnippet}
                    className="w-full px-3 py-1.5 rounded-lg text-xs font-mono resize-none outline-none"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-secondary)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => copyText(floatingSnippet, 'floating')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-fg)',
                    }}
                  >
                    {copiedKey === 'floating' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedKey === 'floating' ? 'Copied Floating Snippet' : 'Copy Floating Widget'}
                  </button>
                </div>
              )}

              {/* Widget & Embed Theme Selector (Strictly for iframe & Floating Widgets) */}
              <div
                className="mt-5 pt-4 space-y-3"
                style={{ borderTop: '1px solid var(--border-color)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      <Palette className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                      <span>Widget &amp; Embed Themes</span>
                      <span
                        className="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                        }}
                      >
                        Embeds only
                      </span>
                    </div>
                    <p
                      className="text-[11px] mt-0.5 leading-snug"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Match embedded widgets to your website. Your public Compact Card &amp; Creator
                      Page always keep the official Buy Me a Gift Light/Dark identity.
                    </p>
                  </div>
                  <span
                    className="text-[11px] font-medium px-2 py-0.5 rounded-md shrink-0"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    {activeWidgetThemeName}
                  </span>
                </div>

                <div className="max-h-44 overflow-y-auto pr-1 grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {/* Match Brand Theme (Auto) */}
                  <button
                    type="button"
                    onClick={() => {
                      setWidgetTheme('auto')
                      setPreviewTarget('widget')
                    }}
                    className="flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-lg text-left transition-all cursor-pointer"
                    style={{
                      backgroundColor:
                        widgetTheme === 'auto' ? 'var(--tile-active-bg)' : 'var(--bg-muted)',
                      color: 'var(--text-primary)',
                      border: `1.5px solid ${
                        widgetTheme === 'auto' ? 'var(--accent)' : 'var(--border-color)'
                      }`,
                    }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="grid grid-cols-2 gap-0.5 p-1 rounded border border-black/15 shrink-0"
                        style={{ backgroundColor: '#fff8f4' }}
                      >
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#171c28' }} />
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#f25c36' }} />
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#111318' }} />
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: '#ff6a42' }} />
                      </span>
                      <span className="text-[11px] font-medium truncate">Brand (Auto)</span>
                    </div>
                    {widgetTheme === 'auto' && (
                      <Check className="w-3 h-3 shrink-0" style={{ color: 'var(--accent)' }} />
                    )}
                  </button>

                  {THEMES.map((t) => {
                    const active = widgetTheme === t.id
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setWidgetTheme(t.id)
                          setPreviewTarget('widget')
                        }}
                        className="flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-lg text-left transition-all cursor-pointer"
                        style={{
                          backgroundColor: active ? 'var(--tile-active-bg)' : 'var(--bg-muted)',
                          color: 'var(--text-primary)',
                          border: `1.5px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                        }}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="grid grid-cols-2 gap-0.5 p-1 rounded border border-black/15 shrink-0"
                            style={{ backgroundColor: t.bg }}
                          >
                            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: t.text }} />
                            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: t.accent }} />
                            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: t.secondary }} />
                            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: t.swatch }} />
                          </span>
                          <span className="text-[11px] font-medium truncate">{t.name}</span>
                        </div>
                        {active && (
                          <Check className="w-3 h-3 shrink-0" style={{ color: 'var(--accent)' }} />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            </section>
          </div>

          {/* Right: Sticky Balanced Live Preview Canvas */}
          <div className="lg:col-span-5 lg:sticky lg:top-20 w-full max-w-115 mx-auto lg:ml-auto lg:mr-0">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-1">
              {/* Official Brand Page vs Embedded Widget Preview Switch */}
              <div
                className="inline-flex items-center p-0.5 rounded-lg"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setPreviewTarget('brand')}
                  className="px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: previewTarget === 'brand' ? 'var(--bg-card)' : 'transparent',
                    color: previewTarget === 'brand' ? 'var(--text-primary)' : 'var(--text-secondary)',
                    boxShadow: previewTarget === 'brand' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                  }}
                >
                  Brand Page
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTarget('widget')}
                  className="px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: previewTarget === 'widget' ? 'var(--bg-card)' : 'transparent',
                    color: previewTarget === 'widget' ? 'var(--text-primary)' : 'var(--text-secondary)',
                    boxShadow: previewTarget === 'widget' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                  }}
                >
                  Widget Preview
                </button>
              </div>

              {previewTarget === 'brand' && config.layout === 'creator' ? (
                <div
                  className="inline-flex items-center p-0.5 rounded-md"
                  style={{
                    backgroundColor: 'var(--bg-muted)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setPreviewPane('card')}
                    className="px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer"
                    style={{
                      backgroundColor: previewPane === 'card' ? 'var(--accent)' : 'transparent',
                      color: previewPane === 'card' ? 'var(--accent-fg)' : 'var(--text-secondary)',
                    }}
                  >
                    Payment Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewPane('left')}
                    className="px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer"
                    style={{
                      backgroundColor: previewPane === 'left' ? 'var(--accent)' : 'transparent',
                      color: previewPane === 'left' ? 'var(--accent-fg)' : 'var(--text-secondary)',
                    }}
                  >
                    Left Column
                  </button>
                </div>
              ) : (
                <span className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  {previewTarget === 'widget'
                    ? `Widget: ${activeWidgetThemeName}`
                    : `Brand: ${mode === 'dark' ? 'Dark' : 'Light'}`}
                </span>
              )}
            </div>

            {previewTarget === 'widget' ? (
              <div className="space-y-2.5">
                <GiftCard
                  config={fullConfig}
                  widgetTheme={resolvedPreviewWidgetTheme}
                  compact
                  fullWidth
                  showAttribution
                />
                {activeTab === 'floating' && (
                  <div className="flex justify-end px-1">
                    <div
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white"
                      style={{
                        backgroundColor: '#18181b',
                        boxShadow: '0 8px 20px rgba(0,0,0,0.22)',
                      }}
                    >
                      <BrandVisual variant="mark" size={18} />
                      <span>Buy me a {config.giftLabel || 'Gift'}</span>
                    </div>
                  </div>
                )}
              </div>
            ) : config.layout === 'creator' && previewPane === 'left' ? (
              <div
                className="p-5 rounded-2xl"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <CreatorProfilePane config={fullConfig} />
              </div>
            ) : (
              <GiftCard
                config={fullConfig}
                compact
                fullWidth
                hideProfileExtras={config.layout === 'creator'}
              />
            )}
          </div>
        </div>
      </main>

      <AvatarStudioModal
        open={avatarModalOpen}
        onClose={() => setAvatarModalOpen(false)}
        displayName={config.name}
        avatar={config.avatar}
        avatarUrl={config.avatarUrl}
        borderRadius={config.borderRadius}
        onUpdateAvatar={updateAvatar}
        onUpdateAvatarUrl={(url) => setConfig((prev) => ({ ...prev, avatarUrl: url }))}
      />

      <Footer />
    </div>
  )
}
