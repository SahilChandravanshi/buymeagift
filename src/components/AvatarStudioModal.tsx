import { useEffect, useState } from 'react'
import { Check, Gift, RotateCcw, Shuffle, Upload, X } from 'lucide-react'
import { CustomAvatar } from '@/components/CustomAvatar'
import {
  AVATAR_BG_COLORS,
  AvatarConfig,
  AvatarFrameShape,
  AvatarGender,
  AvatarMode,
  CLOTHING_COLORS,
  CLOTHING_STYLES,
  DEFAULT_AVATAR,
  EARRING_STYLES,
  EYE_STYLES,
  EYEBROW_STYLES,
  FACE_SHAPES,
  FACIAL_HAIR_STYLES,
  GLASSES_STYLES,
  HAIR_COLORS,
  HAIR_STYLES,
  HEADWEAR_STYLES,
  MOUTH_STYLES,
  MUSTACHE_STYLES,
  NOSE_PIN_STYLES,
  resolveColorHex,
  SKIN_TONES,
} from '@/lib/config'

interface AvatarStudioModalProps {
  open: boolean
  onClose: () => void
  displayName: string
  avatar: AvatarConfig
  avatarUrl: string
  borderRadius: number
  onUpdateAvatar: (patch: Partial<AvatarConfig>) => void
  onUpdateAvatarUrl: (url: string) => void
}

type StudioTab = 'face' | 'hair' | 'expression' | 'accessories' | 'outfit'

export function AvatarStudioModal({
  open,
  onClose,
  displayName,
  avatar,
  avatarUrl,
  borderRadius,
  onUpdateAvatar,
  onUpdateAvatarUrl,
}: AvatarStudioModalProps) {
  const [subTab, setSubTab] = useState<StudioTab>('face')

  useEffect(() => {
    if (!open) return
    const prevBodyOverflow = document.body.style.overflow
    const prevHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevBodyOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
      document.removeEventListener('keydown', handleKey)
    }
  }, [open, onClose])

  if (!open) return null

  const pickRandom = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]

  const handleGenderSwitch = (gender: AvatarGender) => {
    if (gender === 'female') {
      const femaleHair = HAIR_STYLES.find((h) => h.id === avatar.hairStyle && (h.gender === 'female' || h.gender === 'all'))
      const femaleCloth = CLOTHING_STYLES.find((c) => c.id === avatar.clothingStyle && (c.gender === 'female' || c.gender === 'all'))
      onUpdateAvatar({
        gender: 'female',
        facialHair: 'none',
        mustache: 'none',
        hairStyle: femaleHair ? avatar.hairStyle : 'longWavy',
        clothingStyle: femaleCloth ? avatar.clothingStyle : 'top',
      })
    } else {
      const maleHair = HAIR_STYLES.find((h) => h.id === avatar.hairStyle && (h.gender === 'male' || h.gender === 'all'))
      const maleCloth = CLOTHING_STYLES.find((c) => c.id === avatar.clothingStyle && (c.gender === 'male' || c.gender === 'all'))
      onUpdateAvatar({
        gender: 'male',
        hairStyle: maleHair ? avatar.hairStyle : 'shortWavy',
        clothingStyle: maleCloth ? avatar.clothingStyle : 'hoodie',
      })
    }
  }

  const randomizeAvatar = () => {
    const bgChoices = AVATAR_BG_COLORS.filter((c) => c.id !== 'theme')
    const validHairs = HAIR_STYLES.filter((h) => h.gender === 'all' || h.gender === avatar.gender)
    const validClothes = CLOTHING_STYLES.filter((c) => c.gender === 'all' || c.gender === avatar.gender)
    onUpdateAvatar({
      mode: 'avatar',
      skinTone: pickRandom(SKIN_TONES).id,
      faceShape: pickRandom(FACE_SHAPES).id,
      hairStyle: pickRandom(validHairs).id,
      hairColor: pickRandom(HAIR_COLORS).id,
      eyeStyle: pickRandom(EYE_STYLES).id,
      eyebrowStyle: pickRandom(EYEBROW_STYLES).id,
      mouthStyle: pickRandom(MOUTH_STYLES).id,
      facialHair: avatar.gender === 'male' ? pickRandom(FACIAL_HAIR_STYLES).id : 'none',
      mustache: avatar.gender === 'male' ? pickRandom(MUSTACHE_STYLES).id : 'none',
      glasses: pickRandom(GLASSES_STYLES).id,
      headwear: pickRandom(HEADWEAR_STYLES).id,
      headphones: Math.random() > 0.72,
      earrings: avatar.gender === 'female' ? pickRandom(EARRING_STYLES).id : 'none',
      nosePin: avatar.gender === 'female' && Math.random() > 0.65 ? pickRandom(NOSE_PIN_STYLES).id : 'none',
      clothingStyle: pickRandom(validClothes).id,
      clothingColor: pickRandom(CLOTHING_COLORS).id,
      bgColor: pickRandom(bgChoices).id,
    })
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const img = new window.Image()
      img.onload = () => {
        const size = 96
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')
        if (!ctx) return
        const minSide = Math.min(img.width, img.height)
        const sx = (img.width - minSide) / 2
        const sy = (img.height - minSide) / 2
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size)
        const dataUrl = canvas.toDataURL('image/jpeg', 0.72)
        onUpdateAvatarUrl(dataUrl)
        onUpdateAvatar({ mode: 'photo' })
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const initials = (displayName.trim() || 'Your Name')
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  const initialsBgObj = AVATAR_BG_COLORS.find((c) => c.id === avatar.bgColor)
  const customInitialsBg = initialsBgObj?.hex || ''
  const customInitialsFg = avatar.bgColor === '27272a' ? '#ffffff' : '#18181b'

  const previewFrameRadius =
    avatar.frameShape === 'square' ? `${Math.round(Math.max(0, Math.min(28, borderRadius)) * 0.65)}px` : '9999px'
  const currentHairHex = resolveColorHex(avatar.hairColor, HAIR_COLORS, '#1e1b18')
  const currentEyebrowHex =
    avatar.eyebrowColor === 'match'
      ? currentHairHex
      : resolveColorHex(avatar.eyebrowColor, HAIR_COLORS, '#1e1b18')
  const currentFacialHairHex =
    avatar.facialHairColor === 'match'
      ? currentHairHex
      : resolveColorHex(avatar.facialHairColor, HAIR_COLORS, '#1e1b18')
  const currentClothHex = resolveColorHex(avatar.clothingColor, CLOTHING_COLORS, '#27272a')

  const filteredHairStyles = HAIR_STYLES.filter(
    (h) => h.gender === 'all' || h.gender === avatar.gender
  )
  const casualClothes = CLOTHING_STYLES.filter(
    (c) => c.category === 'casual' && (c.gender === 'all' || c.gender === avatar.gender)
  )
  const formalClothes = CLOTHING_STYLES.filter(
    (c) => c.category === 'formal' && (c.gender === 'all' || c.gender === avatar.gender)
  )

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.58)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Profile Picture & Avatar Studio"
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-card)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-color)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.4)',
        }}
      >
        {/* Modal Header */}
        <div
          className="px-5 py-4 flex items-center justify-between gap-4 shrink-0"
          style={{ borderBottom: '1px solid var(--border-color)' }}
        >
          <div>
            <h2 className="text-base font-semibold">Profile Picture &amp; Avatar Studio</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              Choose initials, upload a photo, or design your own custom avatar.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg cursor-pointer opacity-70 hover:opacity-100"
            style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-primary)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div
          className="px-5 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0"
          style={{ backgroundColor: 'var(--bg-muted)', borderBottom: '1px solid var(--border-color)' }}
        >
          <div className="flex items-center gap-1.5">
            {(
              [
                { id: 'initials', label: 'Initials Badge' },
                { id: 'avatar', label: 'Custom Avatar' },
                { id: 'photo', label: 'Upload / URL Photo' },
              ] as { id: AvatarMode; label: string }[]
            ).map((m) => {
              const active = avatar.mode === m.id
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onUpdateAvatar({ mode: m.id })}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'var(--bg-card)',
                    color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                    border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                  }}
                >
                  {m.label}
                </button>
              )
            })}
          </div>

          {avatar.mode === 'avatar' && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={randomizeAvatar}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <Shuffle className="w-3.5 h-3.5" />
                Shuffle
              </button>
              <button
                type="button"
                onClick={() => onUpdateAvatar({ ...DEFAULT_AVATAR, mode: 'avatar', gender: avatar.gender })}
                title="Reset avatar"
                className="p-1.5 rounded-lg cursor-pointer opacity-80 hover:opacity-100"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Modal Body: Pinned Preview (top on mobile, left on desktop) + Independently Scrollable Controls */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
          {/* Pinned Live Preview Pane */}
          <div
            className="shrink-0 md:w-64 p-4 sm:p-5 flex flex-row md:flex-col items-center justify-center gap-4 border-b md:border-b-0 md:border-r"
            style={{
              borderColor: 'var(--border-color)',
              backgroundColor: 'var(--bg-card)',
            }}
          >
            <div
              className="h-28 w-28 sm:h-36 sm:w-36 md:h-44 md:w-44 overflow-hidden flex items-center justify-center shadow-md shrink-0 transition-all"
              style={{
                borderRadius: previewFrameRadius,
                border: '3px solid var(--border-color)',
                backgroundColor: 'var(--bg-muted)',
              }}
            >
              {avatar.mode === 'avatar' ? (
                <CustomAvatar avatar={avatar} size={176} className="w-full h-full" />
              ) : avatar.mode === 'photo' && avatarUrl ? (
                <img src={avatarUrl} alt={displayName} className="h-full w-full object-cover" />
              ) : (
                <div
                  className="h-full w-full flex items-center justify-center text-3xl md:text-4xl font-bold tracking-wide"
                  style={{
                    backgroundColor: customInitialsBg || 'var(--accent)',
                    color: customInitialsBg ? customInitialsFg : 'var(--accent-fg)',
                  }}
                >
                  {initials || <Gift className="w-10 h-10 md:w-12 md:h-12" />}
                </div>
              )}
            </div>

            <div className="w-full max-w-[190px] md:max-w-none space-y-2.5">
              {/* Frame Shape Selector (Circular vs Square using Widget Border Roundness) */}
              <div className="space-y-1">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-center opacity-75">
                  Frame Shape
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: 'circle', label: 'Circular' },
                      { id: 'square', label: 'Square' },
                    ] as { id: AvatarFrameShape; label: string }[]
                  ).map((fr) => {
                    const active = (avatar.frameShape ?? 'circle') === fr.id
                    return (
                      <button
                        key={fr.id}
                        type="button"
                        onClick={() => onUpdateAvatar({ frameShape: fr.id })}
                        className="py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                        style={{
                          backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                          color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                          border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                        }}
                      >
                        {fr.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {avatar.mode === 'avatar' && (
                <div className="space-y-1">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-center opacity-75">
                    Gender Style
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { id: 'male', label: 'Male' },
                        { id: 'female', label: 'Female' },
                      ] as { id: AvatarGender; label: string }[]
                    ).map((g) => {
                      const active = avatar.gender === g.id
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => handleGenderSwitch(g.id)}
                          className="py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                          style={{
                            backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                            color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                            border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                          }}
                        >
                          {g.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Scrollable Customization Controls Pane */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6 space-y-4">
              {avatar.mode === 'initials' && (
                <div className="space-y-4">
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Displays your initials (<strong>{initials}</strong>) inside a clean circular
                    badge. Pick a background color below:
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {AVATAR_BG_COLORS.map((c) => {
                      const active = avatar.bgColor === c.id
                      return (
                        <button
                          key={c.id}
                          type="button"
                          title={c.label}
                          onClick={() => onUpdateAvatar({ bgColor: c.id })}
                          className="h-9 w-9 rounded-full cursor-pointer transition-transform hover:scale-110 flex items-center justify-center text-xs font-bold"
                          style={{
                            backgroundColor: c.hex || 'var(--accent)',
                            color: c.hex ? '#18181b' : 'var(--accent-fg)',
                            border: active ? '3px solid var(--text-primary)' : '1px solid var(--border-color)',
                          }}
                        >
                          {c.id === 'theme' ? 'T' : ''}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {avatar.mode === 'photo' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 opacity-80">
                      Upload from Device
                    </label>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <label
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-opacity hover:opacity-90"
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-fg)',
                        }}
                      >
                        <Upload className="w-4 h-4" />
                        Choose Photo
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                      </label>
                      {avatarUrl && (
                        <button
                          type="button"
                          onClick={() => onUpdateAvatarUrl('')}
                          className="px-3.5 py-2.5 rounded-xl text-xs font-medium cursor-pointer"
                          style={{
                            backgroundColor: 'var(--bg-muted)',
                            color: 'var(--text-secondary)',
                            border: '1px solid var(--border-color)',
                          }}
                        >
                          Remove Photo
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 opacity-80">
                      Or Paste Public Image URL
                    </label>
                    <input
                      type="url"
                      value={avatarUrl.startsWith('data:') ? '' : avatarUrl}
                      onChange={(e) => onUpdateAvatarUrl(e.target.value)}
                      placeholder="https://github.com/username.png"
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs outline-none"
                      style={{
                        backgroundColor: 'var(--bg-input)',
                        border: '1px solid var(--border-color)',
                        color: 'var(--text-primary)',
                      }}
                    />
                    <p className="text-[11px] mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      Uploaded photos are compressed and embedded directly inside your shareable
                      link (zero database). For a shorter URL, paste a public link from GitHub,
                      ImgBB, or Postimages.
                    </p>
                  </div>
                </div>
              )}

              {avatar.mode === 'avatar' && (
                <div className="space-y-4">
                  {/* Category Sub-tabs */}
                  <div className="flex flex-wrap gap-1.5 pb-3" style={{ borderBottom: '1px solid var(--border-color)' }}>
                    {(
                      [
                        { id: 'face', label: 'Face' },
                        { id: 'hair', label: 'Hair' },
                        { id: 'expression', label: 'Eyes & Mouth' },
                        { id: 'accessories', label: 'Accessories & Hats' },
                        { id: 'outfit', label: 'Outfit & BG' },
                      ] as { id: StudioTab; label: string }[]
                    ).map((t) => {
                      const active = subTab === t.id
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setSubTab(t.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                          style={{
                            backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                            color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                            border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                          }}
                        >
                          {t.label}
                        </button>
                      )
                    })}
                  </div>

                  {/* Face Tab */}
                  {subTab === 'face' && (
                    <div className="space-y-4">
                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                          Skin Tone
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {SKIN_TONES.map((s) => (
                            <button
                              key={s.id}
                              type="button"
                              title={s.label}
                              onClick={() => onUpdateAvatar({ skinTone: s.id })}
                              className="h-8 w-8 rounded-full cursor-pointer transition-transform hover:scale-110"
                              style={{
                                backgroundColor: s.hex,
                                border:
                                  avatar.skinTone === s.id
                                    ? '3px solid var(--text-primary)'
                                    : '1px solid rgba(0,0,0,0.2)',
                              }}
                            />
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                          Face Shape
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {FACE_SHAPES.map((f) => {
                            const active = avatar.faceShape === f.id
                            return (
                              <button
                                key={f.id}
                                type="button"
                                onClick={() => onUpdateAvatar({ faceShape: f.id })}
                                className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                                style={{
                                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                                  color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                                  border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                                }}
                              >
                                {f.label}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      {avatar.gender === 'male' && (
                        <>
                          <div>
                            <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                              Beard
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {FACIAL_HAIR_STYLES.map((fh) => {
                                const active = avatar.facialHair === fh.id
                                return (
                                  <button
                                    key={fh.id}
                                    type="button"
                                    onClick={() => onUpdateAvatar({ facialHair: fh.id })}
                                    className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                                    style={{
                                      backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                                      color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                                      border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                                    }}
                                  >
                                    {fh.label}
                                  </button>
                                )
                              })}
                            </div>
                          </div>

                          <div>
                            <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                              Mustache
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {MUSTACHE_STYLES.map((ms) => {
                                const active = avatar.mustache === ms.id
                                return (
                                  <button
                                    key={ms.id}
                                    type="button"
                                    onClick={() => onUpdateAvatar({ mustache: ms.id })}
                                    className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                                    style={{
                                      backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                                      color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                                      border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                                    }}
                                  >
                                    {ms.label}
                                  </button>
                                )
                              })}
                            </div>
                          </div>

                          <div>
                            <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                              Beard &amp; Mustache Color
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onUpdateAvatar({ facialHairColor: 'match' })}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                                style={{
                                  backgroundColor:
                                    avatar.facialHairColor === 'match' ? 'var(--accent)' : 'var(--bg-muted)',
                                  color:
                                    avatar.facialHairColor === 'match' ? 'var(--accent-fg)' : 'var(--text-primary)',
                                  border: `1px solid ${
                                    avatar.facialHairColor === 'match' ? 'var(--accent)' : 'var(--border-color)'
                                  }`,
                                }}
                              >
                                Match Hair
                              </button>
                              {HAIR_COLORS.map((hc) => (
                                <button
                                  key={hc.id}
                                  type="button"
                                  title={hc.label}
                                  onClick={() => onUpdateAvatar({ facialHairColor: hc.id })}
                                  className="h-7 w-7 rounded-full cursor-pointer transition-transform hover:scale-110"
                                  style={{
                                    backgroundColor: hc.hex,
                                    border:
                                      avatar.facialHairColor === hc.id
                                        ? '3px solid var(--text-primary)'
                                        : '1px solid rgba(0,0,0,0.22)',
                                  }}
                                />
                              ))}
                              <label
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer"
                                style={{
                                  backgroundColor: 'var(--bg-muted)',
                                  color: 'var(--text-primary)',
                                  border: avatar.facialHairColor.startsWith('#')
                                    ? '2px solid var(--text-primary)'
                                    : '1px solid var(--border-color)',
                                }}
                              >
                                <input
                                  type="color"
                                  value={currentFacialHairHex}
                                  onChange={(e) => onUpdateAvatar({ facialHairColor: e.target.value })}
                                  className="h-5 w-5 rounded-full border-0 bg-transparent cursor-pointer p-0"
                                />
                                <span>Custom</span>
                              </label>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {/* Hair Tab */}
                  {subTab === 'hair' && (
                    <div className="space-y-4">
                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                          Hair Style ({avatar.gender === 'male' ? 'Male & Unisex' : 'Female & Unisex'})
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {filteredHairStyles.map((h) => {
                            const active = avatar.hairStyle === h.id
                            return (
                              <button
                                key={h.id}
                                type="button"
                                onClick={() => onUpdateAvatar({ hairStyle: h.id })}
                                className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                                style={{
                                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                                  color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                                  border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                                }}
                              >
                                {h.label}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                          Hair Color
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {HAIR_COLORS.map((hc) => (
                            <button
                              key={hc.id}
                              type="button"
                              title={hc.label}
                              onClick={() => onUpdateAvatar({ hairColor: hc.id })}
                              className="h-8 w-8 rounded-full cursor-pointer transition-transform hover:scale-110"
                              style={{
                                backgroundColor: hc.hex,
                                border:
                                  avatar.hairColor === hc.id
                                    ? '3px solid var(--text-primary)'
                                    : '1px solid rgba(0,0,0,0.22)',
                              }}
                            />
                          ))}
                          <label
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer"
                            style={{
                              backgroundColor: 'var(--bg-muted)',
                              color: 'var(--text-primary)',
                              border: avatar.hairColor.startsWith('#')
                                ? '2px solid var(--text-primary)'
                                : '1px solid var(--border-color)',
                            }}
                          >
                            <input
                              type="color"
                              value={currentHairHex}
                              onChange={(e) => onUpdateAvatar({ hairColor: e.target.value })}
                              className="h-5 w-5 rounded-full border-0 bg-transparent cursor-pointer p-0"
                            />
                            <span>Custom</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Eyes & Mouth Tab */}
                  {subTab === 'expression' && (
                    <div className="space-y-4">
                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                          Eyes
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {EYE_STYLES.map((e) => {
                            const active = avatar.eyeStyle === e.id
                            return (
                              <button
                                key={e.id}
                                type="button"
                                onClick={() => onUpdateAvatar({ eyeStyle: e.id })}
                                className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                                style={{
                                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                                  color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                                  border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                                }}
                              >
                                {e.label}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                          Eyebrows
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {EYEBROW_STYLES.map((eb) => {
                            const active = avatar.eyebrowStyle === eb.id
                            return (
                              <button
                                key={eb.id}
                                type="button"
                                onClick={() => onUpdateAvatar({ eyebrowStyle: eb.id })}
                                className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                                style={{
                                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                                  color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                                  border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                                }}
                              >
                                {eb.label}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                          Eyebrow Color
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateAvatar({ eyebrowColor: 'match' })}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                            style={{
                              backgroundColor:
                                avatar.eyebrowColor === 'match' ? 'var(--accent)' : 'var(--bg-muted)',
                              color:
                                avatar.eyebrowColor === 'match' ? 'var(--accent-fg)' : 'var(--text-primary)',
                              border: `1px solid ${
                                avatar.eyebrowColor === 'match' ? 'var(--accent)' : 'var(--border-color)'
                              }`,
                            }}
                          >
                            Match Hair
                          </button>
                          {HAIR_COLORS.map((hc) => (
                            <button
                              key={hc.id}
                              type="button"
                              title={hc.label}
                              onClick={() => onUpdateAvatar({ eyebrowColor: hc.id })}
                              className="h-7 w-7 rounded-full cursor-pointer transition-transform hover:scale-110"
                              style={{
                                backgroundColor: hc.hex,
                                border:
                                  avatar.eyebrowColor === hc.id
                                    ? '3px solid var(--text-primary)'
                                    : '1px solid rgba(0,0,0,0.22)',
                              }}
                            />
                          ))}
                          <label
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer"
                            style={{
                              backgroundColor: 'var(--bg-muted)',
                              color: 'var(--text-primary)',
                              border: avatar.eyebrowColor.startsWith('#')
                                ? '2px solid var(--text-primary)'
                                : '1px solid var(--border-color)',
                            }}
                          >
                            <input
                              type="color"
                              value={currentEyebrowHex}
                              onChange={(e) => onUpdateAvatar({ eyebrowColor: e.target.value })}
                              className="h-5 w-5 rounded-full border-0 bg-transparent cursor-pointer p-0"
                            />
                            <span>Custom</span>
                          </label>
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                          Mouth
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {MOUTH_STYLES.map((m) => {
                            const active = avatar.mouthStyle === m.id
                            return (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() => onUpdateAvatar({ mouthStyle: m.id })}
                                className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                                style={{
                                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                                  color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                                  border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                                }}
                              >
                                {m.label}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Accessories & Hats Tab */}
                  {subTab === 'accessories' && (
                    <div className="space-y-4">
                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                          Headwear (Cap, Hat, Painter&apos;s Hat)
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {HEADWEAR_STYLES.map((hw) => {
                            const active = avatar.headwear === hw.id
                            return (
                              <button
                                key={hw.id}
                                type="button"
                                onClick={() => onUpdateAvatar({ headwear: hw.id })}
                                className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                                style={{
                                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                                  color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                                  border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                                }}
                              >
                                {hw.label}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                          Glasses &amp; Audio
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {GLASSES_STYLES.map((g) => {
                            const active = avatar.glasses === g.id
                            return (
                              <button
                                key={g.id}
                                type="button"
                                onClick={() => onUpdateAvatar({ glasses: g.id })}
                                className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                                style={{
                                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                                  color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                                  border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                                }}
                              >
                                {g.label}
                              </button>
                            )
                          })}
                          <button
                            type="button"
                            onClick={() => onUpdateAvatar({ headphones: !avatar.headphones })}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                            style={{
                              backgroundColor: avatar.headphones ? 'var(--accent)' : 'var(--bg-muted)',
                              color: avatar.headphones ? 'var(--accent-fg)' : 'var(--text-primary)',
                              border: `1px solid ${avatar.headphones ? 'var(--accent)' : 'var(--border-color)'}`,
                            }}
                          >
                            🎧 Headphones {avatar.headphones ? 'On' : 'Off'}
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                            Earrings
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {EARRING_STYLES.map((er) => {
                              const active = avatar.earrings === er.id
                              return (
                                <button
                                  key={er.id}
                                  type="button"
                                  onClick={() => onUpdateAvatar({ earrings: er.id })}
                                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                                  style={{
                                    backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                                    color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                                    border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                                  }}
                                >
                                  {er.label}
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        <div>
                          <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                            Nose Pin
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {NOSE_PIN_STYLES.map((np) => {
                              const active = avatar.nosePin === np.id
                              return (
                                <button
                                  key={np.id}
                                  type="button"
                                  onClick={() => onUpdateAvatar({ nosePin: np.id })}
                                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                                  style={{
                                    backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                                    color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                                    border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                                  }}
                                >
                                  {np.label}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Outfit & BG Tab */}
                  {subTab === 'outfit' && (
                    <div className="space-y-4">
                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                          Casual Wear
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {casualClothes.map((cs) => {
                            const active = avatar.clothingStyle === cs.id
                            return (
                              <button
                                key={cs.id}
                                type="button"
                                onClick={() => onUpdateAvatar({ clothingStyle: cs.id })}
                                className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                                style={{
                                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                                  color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                                  border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                                }}
                              >
                                {cs.label}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                          Formal &amp; Ethnic Wear
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {formalClothes.map((cs) => {
                            const active = avatar.clothingStyle === cs.id
                            return (
                              <button
                                key={cs.id}
                                type="button"
                                onClick={() => onUpdateAvatar({ clothingStyle: cs.id })}
                                className="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                                style={{
                                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-muted)',
                                  color: active ? 'var(--accent-fg)' : 'var(--text-primary)',
                                  border: `1px solid ${active ? 'var(--accent)' : 'var(--border-color)'}`,
                                }}
                              >
                                {cs.label}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                          Clothing Color
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {CLOTHING_COLORS.map((cc) => (
                            <button
                              key={cc.id}
                              type="button"
                              title={cc.label}
                              onClick={() => onUpdateAvatar({ clothingColor: cc.id })}
                              className="h-7 w-7 rounded-full cursor-pointer transition-transform hover:scale-110"
                              style={{
                                backgroundColor: cc.hex,
                                border:
                                  avatar.clothingColor === cc.id
                                    ? '3px solid var(--text-primary)'
                                    : '1px solid rgba(0,0,0,0.2)',
                              }}
                            />
                          ))}
                          <label
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer"
                            style={{
                              backgroundColor: 'var(--bg-muted)',
                              color: 'var(--text-primary)',
                              border: avatar.clothingColor.startsWith('#')
                                ? '2px solid var(--text-primary)'
                                : '1px solid var(--border-color)',
                            }}
                          >
                            <input
                              type="color"
                              value={currentClothHex}
                              onChange={(e) => onUpdateAvatar({ clothingColor: e.target.value })}
                              className="h-5 w-5 rounded-full border-0 bg-transparent cursor-pointer p-0"
                            />
                            <span>Custom</span>
                          </label>
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                          Avatar Background
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {AVATAR_BG_COLORS.map((c) => {
                            const active = avatar.bgColor === c.id
                            return (
                              <button
                                key={c.id}
                                type="button"
                                title={c.label}
                                onClick={() => onUpdateAvatar({ bgColor: c.id })}
                                className="h-7 w-7 rounded-full cursor-pointer transition-transform hover:scale-110 flex items-center justify-center text-[10px] font-bold"
                                style={{
                                  backgroundColor: c.hex || 'var(--bg-muted)',
                                  color: 'var(--text-primary)',
                                  border: active
                                    ? '3px solid var(--text-primary)'
                                    : '1px solid var(--border-color)',
                                }}
                              >
                                {c.id === 'theme' ? 'T' : ''}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
          </div>
        </div>

        {/* Modal Footer */}
        <div
          className="px-5 py-3.5 flex items-center justify-end gap-2 shrink-0"
          style={{ borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-muted)' }}
        >
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-fg)',
            }}
          >
            <Check className="w-3.5 h-3.5" />
            Done
          </button>
        </div>
      </div>
    </div>
  )
}
