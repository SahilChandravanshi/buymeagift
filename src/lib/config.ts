import LZString from 'lz-string'

export type ThemeId =
  | 'light' | 'dark' | 'cupcake' | 'bumblebee' | 'emerald' | 'corporate' | 'synthwave' | 'valentine' | 'halloween' | 'garden' | 'forest' | 'lofi' | 'pastel' | 'fantasy' | 'wireframe' | 'black' | 'luxury' | 'dracula' | 'cmyk' | 'autumn' | 'business' | 'night' | 'coffee' | 'winter' | 'dim' | 'nord' | 'sunset' | 'caramellatte' | 'silk'

export const MIN_TIERS = 3
export const MAX_TIERS = 6
export const MAX_SHOWCASE_ITEMS = 20
export const MAX_PINNED_SHOWCASE = 3
export const MAX_SHOWCASE_DESC_WORDS = 100
export const MAX_SHOWCASE_DESC_CHARS = 700
export const MAX_BIO_CHARS = 120
export const MAX_BIO_LINES = 3
export const MIN_RADIUS = 0
export const MAX_RADIUS = 28
export const DEFAULT_RADIUS = 16

export interface GiftTier {
  icon: string
  name: string
  tagline: string
  amount: number
}

export interface SocialLinks {
  github?: string
  twitter?: string
  instagram?: string
  youtube?: string
  website?: string
}

export type PageLayout = 'card' | 'creator'

export interface ShowcaseItem {
  icon: string
  title: string
  description: string
  url: string
  pinned?: boolean
}

export const SAMPLE_SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    icon: '',
    title: 'My Main Project',
    description: 'An open-source tool I built to save time and make everyday workflows faster.',
    url: 'https://github.com',
  },
  {
    icon: '',
    title: 'Weekly Newsletter',
    description: 'Practical guides, deep dives, and lessons learned from building on the web.',
    url: 'https://example.com',
  },
]

export type AvatarMode = 'initials' | 'avatar' | 'photo'
export type AvatarGender = 'male' | 'female'
export type AvatarFrameShape = 'circle' | 'square'
export type FaceShape = 'oval' | 'round' | 'square' | 'heart' | 'diamond' | 'long'
export type HairStyle =
  | 'shortWavy'
  | 'sidePart'
  | 'curtains'
  | 'slickBack'
  | 'quiff'
  | 'messy'
  | 'curly'
  | 'spiky'
  | 'buzz'
  | 'pompadour'
  | 'fade'
  | 'mullet'
  | 'manBun'
  | 'longStraight'
  | 'longWavy'
  | 'sideSwept'
  | 'curtainBangs'
  | 'bob'
  | 'pixie'
  | 'ponytail'
  | 'bun'
  | 'spaceBuns'
  | 'pigtails'
  | 'braids'
  | 'afro'
  | 'bald'
export type EyeStyle = 'normal' | 'happy' | 'wink' | 'wide' | 'relaxed' | 'focused'
export type EyebrowStyle = 'natural' | 'thick' | 'raised' | 'soft' | 'arched'
export type MouthStyle = 'smile' | 'grin' | 'neutral' | 'smirk' | 'laugh' | 'open'
export type FacialHairStyle = 'none' | 'stubble' | 'goatee' | 'shortBeard' | 'fullBeard'
export type MustacheStyle = 'none' | 'stubble' | 'classic' | 'handlebar' | 'pencil' | 'chevron' | 'walrus'
export type GlassesStyle = 'none' | 'round' | 'square' | 'sunglasses' | 'aviator'
export type HeadwearStyle = 'none' | 'cap' | 'beanie' | 'fedora' | 'beret' | 'bucket'
export type EarringStyle = 'none' | 'studs' | 'hoops' | 'drops'
export type NosePinStyle = 'none' | 'stud' | 'ring'
export type ClothingStyle =
  | 'tshirt'
  | 'hoodie'
  | 'polo'
  | 'shirt'
  | 'suit'
  | 'jacket'
  | 'turtleneck'
  | 'sweater'
  | 'frock'
  | 'top'
  | 'blouse'
  | 'kurta'

export interface AvatarConfig {
  mode: AvatarMode
  gender: AvatarGender
  frameShape: AvatarFrameShape
  skinTone: string
  faceShape: FaceShape
  hairStyle: HairStyle
  hairColor: string
  eyeStyle: EyeStyle
  eyebrowStyle: EyebrowStyle
  eyebrowColor: string
  mouthStyle: MouthStyle
  facialHair: FacialHairStyle
  mustache: MustacheStyle
  facialHairColor: string
  glasses: GlassesStyle
  headwear: HeadwearStyle
  headphones: boolean
  earrings: EarringStyle
  nosePin: NosePinStyle
  clothingStyle: ClothingStyle
  clothingColor: string
  bgColor: string
}

export const SKIN_TONES: { id: string; label: string; hex: string }[] = [
  { id: 'porcelain', label: 'Porcelain', hex: '#fde2cc' },
  { id: 'light', label: 'Light', hex: '#f3cfb3' },
  { id: 'wheat', label: 'Warm Wheat', hex: '#e2b28d' },
  { id: 'tan', label: 'Medium Tan', hex: '#c88f65' },
  { id: 'brown', label: 'Rich Brown', hex: '#9c6644' },
  { id: 'deep', label: 'Deep', hex: '#68402a' },
]

export const FACE_SHAPES: { id: FaceShape; label: string }[] = [
  { id: 'oval', label: 'Oval' },
  { id: 'round', label: 'Round' },
  { id: 'square', label: 'Square' },
  { id: 'heart', label: 'Heart' },
  { id: 'diamond', label: 'Diamond' },
  { id: 'long', label: 'Long' },
]

export const HAIR_STYLES: { id: HairStyle; label: string; gender: 'all' | AvatarGender }[] = [
  { id: 'shortWavy', label: 'Short Wavy', gender: 'male' },
  { id: 'sidePart', label: 'Side Part', gender: 'male' },
  { id: 'curtains', label: 'Middle Part', gender: 'male' },
  { id: 'slickBack', label: 'Slick Back', gender: 'male' },
  { id: 'quiff', label: 'Textured Quiff', gender: 'male' },
  { id: 'pompadour', label: 'Pompadour', gender: 'male' },
  { id: 'messy', label: 'Messy', gender: 'all' },
  { id: 'fade', label: 'Classic Fade', gender: 'male' },
  { id: 'mullet', label: 'Modern Mullet', gender: 'male' },
  { id: 'manBun', label: 'Man Bun', gender: 'male' },
  { id: 'spiky', label: 'Spiky', gender: 'male' },
  { id: 'buzz', label: 'Buzz Cut', gender: 'male' },
  { id: 'curly', label: 'Curly', gender: 'all' },
  { id: 'longStraight', label: 'Long Straight', gender: 'female' },
  { id: 'longWavy', label: 'Long Wavy', gender: 'female' },
  { id: 'sideSwept', label: 'Side Swept', gender: 'female' },
  { id: 'curtainBangs', label: 'Curtain Bangs', gender: 'female' },
  { id: 'bob', label: 'Classic Bob', gender: 'female' },
  { id: 'pixie', label: 'Pixie Cut', gender: 'female' },
  { id: 'ponytail', label: 'Ponytail', gender: 'female' },
  { id: 'bun', label: 'Top Bun', gender: 'female' },
  { id: 'spaceBuns', label: 'Space Buns', gender: 'female' },
  { id: 'pigtails', label: 'Twin Pigtails', gender: 'female' },
  { id: 'braids', label: 'Twin Braids', gender: 'female' },
  { id: 'afro', label: 'Afro', gender: 'all' },
  { id: 'bald', label: 'Bald', gender: 'all' },
]

export const HAIR_COLORS: { id: string; label: string; hex: string }[] = [
  { id: 'black', label: 'Black', hex: '#1e1b18' },
  { id: 'brown', label: 'Brown', hex: '#5c3a21' },
  { id: 'red', label: 'Red', hex: '#9a3412' },
  { id: 'white', label: 'White', hex: '#e5e7eb' },
]

export function resolveColorHex(
  value: string | undefined,
  presets: { id: string; hex: string }[],
  fallback: string
): string {
  if (!value) return fallback
  if (/^#[0-9a-fA-F]{6}$/.test(value)) return value
  return presets.find((p) => p.id === value)?.hex ?? fallback
}

export const EYE_STYLES: { id: EyeStyle; label: string }[] = [
  { id: 'normal', label: 'Normal' },
  { id: 'happy', label: 'Happy' },
  { id: 'wink', label: 'Wink' },
  { id: 'wide', label: 'Wide' },
  { id: 'relaxed', label: 'Relaxed' },
  { id: 'focused', label: 'Focused' },
]

export const EYEBROW_STYLES: { id: EyebrowStyle; label: string }[] = [
  { id: 'natural', label: 'Natural' },
  { id: 'thick', label: 'Thick' },
  { id: 'raised', label: 'Raised' },
  { id: 'soft', label: 'Soft' },
  { id: 'arched', label: 'Arched' },
]

export const MOUTH_STYLES: { id: MouthStyle; label: string }[] = [
  { id: 'smile', label: 'Smile' },
  { id: 'grin', label: 'Grin' },
  { id: 'smirk', label: 'Smirk' },
  { id: 'laugh', label: 'Laugh' },
  { id: 'neutral', label: 'Neutral' },
  { id: 'open', label: 'Surprised' },
]

export const FACIAL_HAIR_STYLES: { id: FacialHairStyle; label: string }[] = [
  { id: 'none', label: 'Clean' },
  { id: 'stubble', label: 'Stubble' },
  { id: 'goatee', label: 'Goatee' },
  { id: 'shortBeard', label: 'Short Beard' },
  { id: 'fullBeard', label: 'Full Beard' },
]

export const MUSTACHE_STYLES: { id: MustacheStyle; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'stubble', label: 'Stubble' },
  { id: 'classic', label: 'Classic' },
  { id: 'handlebar', label: 'Handlebar' },
  { id: 'pencil', label: 'Pencil' },
  { id: 'chevron', label: 'Chevron' },
  { id: 'walrus', label: 'Full Walrus' },
]

export const GLASSES_STYLES: { id: GlassesStyle; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'round', label: 'Round' },
  { id: 'square', label: 'Square' },
  { id: 'sunglasses', label: 'Shades' },
  { id: 'aviator', label: 'Aviator' },
]

export const HEADWEAR_STYLES: { id: HeadwearStyle; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'cap', label: 'Baseball Cap' },
  { id: 'beanie', label: 'Beanie' },
  { id: 'fedora', label: 'Fedora Hat' },
  { id: 'beret', label: "Painter's Hat" },
  { id: 'bucket', label: 'Bucket Hat' },
]

export const EARRING_STYLES: { id: EarringStyle; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'studs', label: 'Studs' },
  { id: 'hoops', label: 'Gold Hoops' },
  { id: 'drops', label: 'Drops' },
]

export const NOSE_PIN_STYLES: { id: NosePinStyle; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'stud', label: 'Nose Stud' },
  { id: 'ring', label: 'Nose Ring' },
]

export const CLOTHING_STYLES: {
  id: ClothingStyle
  label: string
  category: 'casual' | 'formal'
  gender: 'all' | AvatarGender
}[] = [
  { id: 'tshirt', label: 'T-Shirt', category: 'casual', gender: 'all' },
  { id: 'hoodie', label: 'Hoodie', category: 'casual', gender: 'all' },
  { id: 'jacket', label: 'Jacket', category: 'casual', gender: 'all' },
  { id: 'sweater', label: 'V-Neck Sweater', category: 'casual', gender: 'all' },
  { id: 'top', label: 'Casual Top', category: 'casual', gender: 'female' },
  { id: 'frock', label: 'Frock / Dress', category: 'casual', gender: 'female' },
  { id: 'polo', label: 'Polo Shirt', category: 'formal', gender: 'all' },
  { id: 'shirt', label: 'Formal Shirt & Tie', category: 'formal', gender: 'male' },
  { id: 'suit', label: 'Suit & Blazer', category: 'formal', gender: 'all' },
  { id: 'turtleneck', label: 'Turtleneck', category: 'formal', gender: 'all' },
  { id: 'blouse', label: 'Formal Blouse', category: 'formal', gender: 'female' },
  { id: 'kurta', label: 'Ethnic Kurta', category: 'formal', gender: 'all' },
]

export const CLOTHING_COLORS: { id: string; label: string; hex: string }[] = [
  { id: 'charcoal', label: 'Charcoal', hex: '#27272a' },
  { id: 'navy', label: 'Navy', hex: '#1e3a5f' },
  { id: 'forest', label: 'Forest', hex: '#2d5a3c' },
  { id: 'burgundy', label: 'Burgundy', hex: '#7f1d1d' },
  { id: 'slate', label: 'Slate Blue', hex: '#475569' },
  { id: 'camel', label: 'Camel', hex: '#a16207' },
  { id: 'olive', label: 'Olive', hex: '#4d5d38' },
  { id: 'plum', label: 'Plum', hex: '#581c87' },
  { id: 'rose', label: 'Dusty Rose', hex: '#be5d79' },
  { id: 'teal', label: 'Teal', hex: '#115e59' },
  { id: 'ivory', label: 'Ivory', hex: '#e5e5e0' },
]

export const AVATAR_BG_COLORS: { id: string; label: string; hex: string }[] = [
  { id: 'theme', label: 'Theme Default', hex: '' },
  { id: 'e2e8f0', label: 'Slate', hex: '#e2e8f0' },
  { id: 'fde68a', label: 'Amber', hex: '#fde68a' },
  { id: 'fecdd3', label: 'Rose', hex: '#fecdd3' },
  { id: 'bbf7d0', label: 'Mint', hex: '#bbf7d0' },
  { id: 'bfdbfe', label: 'Sky', hex: '#bfdbfe' },
  { id: 'ddd6fe', label: 'Lavender', hex: '#ddd6fe' },
  { id: 'fed7aa', label: 'Peach', hex: '#fed7aa' },
  { id: '27272a', label: 'Charcoal', hex: '#27272a' },
]

export const DEFAULT_AVATAR: AvatarConfig = {
  mode: 'initials',
  gender: 'male',
  frameShape: 'circle',
  skinTone: 'wheat',
  faceShape: 'oval',
  hairStyle: 'shortWavy',
  hairColor: 'black',
  eyeStyle: 'normal',
  eyebrowStyle: 'natural',
  eyebrowColor: 'black',
  mouthStyle: 'smile',
  facialHair: 'none',
  mustache: 'none',
  facialHairColor: 'black',
  glasses: 'none',
  headwear: 'none',
  headphones: false,
  earrings: 'none',
  nosePin: 'none',
  clothingStyle: 'hoodie',
  clothingColor: 'charcoal',
  bgColor: 'e2e8f0',
}

export interface GiftConfig {
  name: string
  bio: string
  upiId: string
  avatarUrl: string
  avatar: AvatarConfig
  theme: ThemeId
  borderRadius: number
  giftLabel: string
  thankYouMessage: string
  tiers: GiftTier[]
  socials: SocialLinks
  layout: PageLayout
  about: string
  showcaseHeading: string
  showcase: ShowcaseItem[]
}

export interface StarterPack {
  id: string
  label: string
  niche: string
  emoji: string
  giftLabel: string
  tiers: GiftTier[]
}

export interface EmojiCategory {
  label: string
  emojis: string[]
}

export interface ThemeMeta {
  id: ThemeId
  name: string
  isDark: boolean
  bg: string
  swatch: string
  accent: string
  secondary: string
  text: string
  qrFg: string
}

export const THEMES: ThemeMeta[] = [
  { id: 'light', name: 'Light', isDark: false, bg: '#ffffff', swatch: '#f6f6f7', accent: '#27272a', secondary: '#6366f1', text: '#18181b', qrFg: '#18181b' },
  { id: 'dark', name: 'Dark', isDark: true, bg: '#1e232a', swatch: '#181c22', accent: '#5b6ad0', secondary: '#8b93a7', text: '#d4d8e0', qrFg: '#111827' },
  { id: 'cupcake', name: 'Cupcake', isDark: false, bg: '#faf8f6', swatch: '#f7f5f2', accent: '#4e9fa3', secondary: '#d48da4', text: '#2f2235', qrFg: '#2f2235' },
  { id: 'bumblebee', name: 'Bumblebee', isDark: false, bg: '#ffffff', swatch: '#f8f7f4', accent: '#d99b26', secondary: '#c47d2b', text: '#1c1917', qrFg: '#1c1917' },
  { id: 'emerald', name: 'Emerald', isDark: false, bg: '#ffffff', swatch: '#f4f7f5', accent: '#3b9464', secondary: '#4a76a8', text: '#243038', qrFg: '#1e293b' },
  { id: 'corporate', name: 'Corporate', isDark: false, bg: '#ffffff', swatch: '#f3f4f6', accent: '#3b5998', secondary: '#6b7f9e', text: '#1e2433', qrFg: '#1e2433' },
  { id: 'synthwave', name: 'Synthwave', isDark: true, bg: '#1e1838', swatch: '#17122b', accent: '#b86b9e', secondary: '#5a9ec4', text: '#eae6f7', qrFg: '#1e1838' },
  { id: 'valentine', name: 'Valentine', isDark: false, bg: '#fdf7fa', swatch: '#f9eff4', accent: '#c45b6e', secondary: '#9481c4', text: '#4a2733', qrFg: '#4a2733' },
  { id: 'halloween', name: 'Halloween', isDark: true, bg: '#212121', swatch: '#181818', accent: '#c97428', secondary: '#6c4a8a', text: '#e7e5e4', qrFg: '#181818' },
  { id: 'garden', name: 'Garden', isDark: false, bg: '#f6f5f4', swatch: '#ecebe9', accent: '#4d6e57', secondary: '#8aa392', text: '#1c1b1a', qrFg: '#1c1b1a' },
  { id: 'forest', name: 'Forest', isDark: true, bg: '#1a1616', swatch: '#141111', accent: '#2d8a56', secondary: '#2e7d6b', text: '#e5e2e0', qrFg: '#1a1616' },
  { id: 'lofi', name: 'Lofi', isDark: false, bg: '#ffffff', swatch: '#f5f5f5', accent: '#1c1c1c', secondary: '#525252', text: '#141414', qrFg: '#141414' },
  { id: 'pastel', name: 'Pastel', isDark: false, bg: '#ffffff', swatch: '#f8f9fb', accent: '#9f8ba8', secondary: '#cfa3ab', text: '#334155', qrFg: '#334155' },
  { id: 'fantasy', name: 'Fantasy', isDark: false, bg: '#ffffff', swatch: '#f7f5f9', accent: '#6b3878', secondary: '#3a7ca5', text: '#262230', qrFg: '#262230' },
  { id: 'wireframe', name: 'Wireframe', isDark: false, bg: '#ffffff', swatch: '#f4f4f4', accent: '#6b7280', secondary: '#9ca3af', text: '#1f1f22', qrFg: '#1f1f22' },
  { id: 'black', name: 'Black', isDark: true, bg: '#111111', swatch: '#080808', accent: '#3a3a40', secondary: '#52525b', text: '#ececef', qrFg: '#080808' },
  { id: 'luxury', name: 'Luxury', isDark: true, bg: '#141218', swatch: '#0c0b0e', accent: '#c2994d', secondary: '#2d4363', text: '#d6b06b', qrFg: '#141218' },
  { id: 'dracula', name: 'Dracula', isDark: true, bg: '#282a36', swatch: '#21222c', accent: '#a378c9', secondary: '#c4749d', text: '#ededeb', qrFg: '#282a36' },
  { id: 'cmyk', name: 'CMYK', isDark: false, bg: '#ffffff', swatch: '#f4f5f7', accent: '#3a8bbd', secondary: '#c25982', text: '#1c2026', qrFg: '#1c2026' },
  { id: 'autumn', name: 'Autumn', isDark: false, bg: '#faf8f6', swatch: '#f2efec', accent: '#7d2938', secondary: '#b85c52', text: '#2e201d', qrFg: '#2e201d' },
  { id: 'business', name: 'Business', isDark: true, bg: '#212121', swatch: '#191919', accent: '#2e5c8a', secondary: '#6f828c', text: '#e2e4e8', qrFg: '#191919' },
  { id: 'night', name: 'Night', isDark: true, bg: '#141d30', swatch: '#0e1525', accent: '#4a8fc4', secondary: '#6e7ec4', text: '#dce4f0', qrFg: '#0e1525' },
  { id: 'coffee', name: 'Coffee', isDark: true, bg: '#221a24', swatch: '#1a141c', accent: '#b87b46', secondary: '#3a5657', text: '#d4baa1', qrFg: '#221a24' },
  { id: 'winter', name: 'Winter', isDark: false, bg: '#ffffff', swatch: '#f3f7fc', accent: '#356eb5', secondary: '#5a539c', text: '#32445c', qrFg: '#1e293b' },
  { id: 'dim', name: 'Dim', isDark: true, bg: '#2b313d', swatch: '#242933', accent: '#6ba86e', secondary: '#c97963', text: '#c4d4dc', qrFg: '#242933' },
  { id: 'nord', name: 'Nord', isDark: false, bg: '#f8fafc', swatch: '#eceff4', accent: '#5e81ac', secondary: '#81a1c1', text: '#2e3440', qrFg: '#2e3440' },
  { id: 'sunset', name: 'Sunset', isDark: true, bg: '#1b2730', swatch: '#141d24', accent: '#cc7858', secondary: '#c46b89', text: '#b0c4d4', qrFg: '#141d24' },
  { id: 'caramellatte', name: 'Caramel Latte', isDark: false, bg: '#fffdf9', swatch: '#f7f2ea', accent: '#8c5229', secondary: '#b87f4f', text: '#3d271a', qrFg: '#3d271a' },
  { id: 'silk', name: 'Silk', isDark: false, bg: '#ffffff', swatch: '#f7f5f3', accent: '#292524', secondary: '#78716c', text: '#1c1917', qrFg: '#1c1917' },
]

// Map legacy & removed theme IDs to closest available theme so older links never break
const LEGACY_THEME_MAP: Record<string, ThemeId> = {
  paper: 'light',
  midnight: 'dark',
  matcha: 'garden',
  terracotta: 'caramellatte',
  monochrome: 'lofi',
  abyss: 'forest',
  lemonade: 'emerald',
  acid: 'pastel',
  aqua: 'night',
  cyberpunk: 'bumblebee',
  retro: 'caramellatte',
}

export function resolveThemeId(value: string | null | undefined): ThemeId {
  if (!value) return 'light'
  if (THEMES.some((t) => t.id === value)) return value as ThemeId
  return LEGACY_THEME_MAP[value] ?? 'light'
}

export const EMOJI_CATEGORIES: EmojiCategory[] = [
  {
    label: 'Gifts & Celebrations',
    emojis: [
      '🎁', '🎀', '💐', '🎈', '🎉', '🎊', '🪅', '🎂',
      '🧁', '🍰', '🍫', '🍬', '🍭', '🌹', '🌻', '🪷',
      '🧧', '💌', '🛍️', '🕯️',
    ],
  },
  {
    label: 'Chai, Coffee & Food',
    emojis: [
      '☕', '🍵', '🧋', '🫖', '🥛', '🧃', '🥤', '🍺',
      '🍪', '🍩', '🥐', '🥯', '🍕', '🍔', '🍟', '🌮',
      '🍜', '🍛', '🍱', '🥗', '🍦', '🍨', '🥪', '🍿',
    ],
  },
  {
    label: 'Jewels, Awards & VIP',
    emojis: [
      '💎', '👑', '🏆', '🥇', '🏅', '🎖️', '✨', '🌟',
      '⭐', '💫', '🔥', '⚡', '🪙', '💰', '💸', '🔮',
      '🧿', '🔱', '⚜️', '💠',
    ],
  },
  {
    label: 'Tech, Dev & Work',
    emojis: [
      '💻', '🖥️', '⌨️', '🖱️', '📱', '🚀', '🛸', '🤖',
      '🐛', '🔧', '⚙️', '🛠️', '📡', '🔋', '💡', '🔌',
      '📦', '🧠', '📅', '📈',
    ],
  },
  {
    label: 'Creative, Art & Books',
    emojis: [
      '🎨', '🖌️', '✏️', '✒️', '✍️', '📝', '📚', '📖',
      '📓', '🗒️', '🖼️', '🎭', '🧶', '🪡', '📷', '📸',
      '🎞️', '🎬', '🎥', '🪄',
    ],
  },
  {
    label: 'Gaming, Music & Fitness',
    emojis: [
      '🎮', '🕹️', '👾', '🎲', '♟️', '🎧', '🎙️', '🎸',
      '🎹', '🥁', '🎺', '🎻', '💿', '🎵', '🏋️', '🏃',
      '🚴', '🧘', '🥊', '⚽', '🏏', '🏀', '💧', '🥑',
    ],
  },
  {
    label: 'Hearts, Vibes & Nature',
    emojis: [
      '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍',
      '💖', '💝', '🙏', '👏', '🙌', '🤝', '🫶', '👍',
      '😎', '🥳', '🤩', '😊', '🌈', '☀️', '🌙', '🍀',
    ],
  },
]

// All 11 1-Click Starter Packs pre-filled with all 6 progressive items by default
export const STARTER_PACKS: StarterPack[] = [
  {
    id: 'gifts',
    label: 'Gifts & Presents',
    niche: 'All-Purpose',
    emoji: '🎁',
    giftLabel: 'Gift',
    tiers: [
      { icon: '🎀', name: 'Small Token', tagline: 'Quick thanks', amount: 50 },
      { icon: '🍫', name: 'Sweet Treat', tagline: 'Made my day', amount: 150 },
      { icon: '🧁', name: 'Celebration Box', tagline: 'For great work', amount: 300 },
      { icon: '🎁', name: 'Gift Box', tagline: 'Sweet support', amount: 500 },
      { icon: '💐', name: 'Grand Present', tagline: 'Big gesture', amount: 1000 },
      { icon: '👑', name: 'Royal Hamper', tagline: 'Ultimate patron', amount: 2500 },
    ],
  },
  {
    id: 'chai',
    label: 'Chai & Snacks',
    niche: 'Classic Indian',
    emoji: '🍵',
    giftLabel: 'Chai',
    tiers: [
      { icon: '🍵', name: 'Cutting Chai', tagline: 'Small thanks', amount: 30 },
      { icon: '🍪', name: 'Chai & Biscuit', tagline: 'Quick read', amount: 80 },
      { icon: '🥪', name: 'Chai & Samosa', tagline: 'Evening fuel', amount: 150 },
      { icon: '📅', name: 'Week of Chai', tagline: 'Keeps lights on', amount: 350 },
      { icon: '🫖', name: 'Month of Chai', tagline: 'Makes my month', amount: 900 },
      { icon: '🎁', name: 'Chai Patron', tagline: 'Endless brews', amount: 2000 },
    ],
  },
  {
    id: 'jewels',
    label: 'Jewels & Gems',
    niche: 'YouTube Style',
    emoji: '💎',
    giftLabel: 'Jewel',
    tiers: [
      { icon: '✨', name: 'Spark', tagline: 'Quick shoutout', amount: 49 },
      { icon: '🌟', name: 'Starlight', tagline: 'Bright support', amount: 99 },
      { icon: '💎', name: 'Sapphire', tagline: 'Big appreciation', amount: 199 },
      { icon: '🔥', name: 'Ruby Flame', tagline: 'Super supporter', amount: 499 },
      { icon: '👑', name: 'Crown', tagline: 'VIP legend tier', amount: 999 },
      { icon: '🏆', name: 'Diamond Hall', tagline: 'Top patron badge', amount: 2499 },
    ],
  },
  {
    id: 'dev',
    label: 'Dev & Open Source',
    niche: 'Developers',
    emoji: '💻',
    giftLabel: 'Coffee',
    tiers: [
      { icon: '☕', name: 'Late Fuel', tagline: 'One commit', amount: 100 },
      { icon: '🐛', name: 'Bug Squasher', tagline: 'Thanks for fix', amount: 250 },
      { icon: '⚡', name: 'API Credits', tagline: 'Keeps tools fast', amount: 500 },
      { icon: '🖥️', name: 'Server Bill', tagline: 'Monthly hosting', amount: 1000 },
      { icon: '🚀', name: 'OSS Backer', tagline: 'Next release', amount: 2500 },
      { icon: '🏆', name: 'Gold Sponsor', tagline: 'Core maintainer', amount: 5000 },
    ],
  },
  {
    id: 'writers',
    label: 'Writers & Bloggers',
    niche: 'Newsletters',
    emoji: '✍️',
    giftLabel: 'Book',
    tiers: [
      { icon: '☕', name: 'Espresso', tagline: 'Enjoyed article', amount: 50 },
      { icon: '📝', name: 'Bookmark', tagline: 'Saved for later', amount: 150 },
      { icon: '✍️', name: 'Notebook', tagline: 'For deep research', amount: 300 },
      { icon: '📖', name: 'Paperback', tagline: 'Weekly essays', amount: 500 },
      { icon: '📚', name: 'Hardcover', tagline: 'Ad-free writing', amount: 1000 },
      { icon: '🌟', name: 'Founding Reader', tagline: 'Supports a year', amount: 2500 },
    ],
  },
  {
    id: 'artists',
    label: 'Artists & Designers',
    niche: 'Illustrators',
    emoji: '🎨',
    giftLabel: 'Sketch',
    tiers: [
      { icon: '✏️', name: 'Pencil Pack', tagline: 'Love your style', amount: 75 },
      { icon: '📓', name: 'Sketchpad', tagline: 'For new drafts', amount: 150 },
      { icon: '🖌️', name: 'Fine Brushes', tagline: 'Detailed pieces', amount: 300 },
      { icon: '🎨', name: 'Color Palette', tagline: 'Supports prints', amount: 600 },
      { icon: '🖼️', name: 'Framed Print', tagline: 'Collector love', amount: 1500 },
      { icon: '🏛️', name: 'Gallery Patron', tagline: 'Funds big series', amount: 3000 },
    ],
  },
  {
    id: 'gamers',
    label: 'Gamers & Streamers',
    niche: 'Live Streams',
    emoji: '🎮',
    giftLabel: 'GG',
    tiers: [
      { icon: '⚡', name: 'Energy Drink', tagline: 'GG nice clutch!', amount: 50 },
      { icon: '🎮', name: 'Health Potion', tagline: 'Keep streaming', amount: 149 },
      { icon: '👾', name: 'Extra Life', tagline: 'One more match', amount: 299 },
      { icon: '🔥', name: 'MVP Drop', tagline: 'Insane gameplay', amount: 499 },
      { icon: '🏆', name: 'Squad Carry', tagline: 'Top donor energy', amount: 999 },
      { icon: '👑', name: 'Stream Legend', tagline: 'Hall of fame', amount: 2499 },
    ],
  },
  {
    id: 'fitness',
    label: 'Fitness & Wellness',
    niche: 'Coaches',
    emoji: '🏋️',
    giftLabel: 'Shake',
    tiers: [
      { icon: '💧', name: 'Electrolytes', tagline: 'Workout tip', amount: 75 },
      { icon: '🍌', name: 'Pre-Workout', tagline: 'Extra energy', amount: 150 },
      { icon: '🥗', name: 'Clean Meal', tagline: 'Helpful guide', amount: 300 },
      { icon: '🏋️', name: 'Protein Tub', tagline: 'Fueling gains', amount: 600 },
      { icon: '🥊', name: 'Gear Upgrade', tagline: 'Next-level vids', amount: 1200 },
      { icon: '🏆', name: 'Champion', tagline: 'Huge impact', amount: 2500 },
    ],
  },
  {
    id: 'music',
    label: 'Music & Podcasts',
    niche: 'Audio Creators',
    emoji: '🎙️',
    giftLabel: 'Track',
    tiers: [
      { icon: '🎵', name: 'Single Track', tagline: 'Loved this tune', amount: 49 },
      { icon: '🎧', name: 'Good Vibes', tagline: 'Great episode', amount: 149 },
      { icon: '🎸', name: 'New Strings', tagline: 'Keep playing', amount: 299 },
      { icon: '🎙️', name: 'Studio Hour', tagline: 'Crisp audio', amount: 599 },
      { icon: '💿', name: 'Album Backer', tagline: 'Next EP fund', amount: 1499 },
      { icon: '🌟', name: 'Exec Producer', tagline: 'Credit roll VIP', amount: 2999 },
    ],
  },
  {
    id: 'educators',
    label: 'Educators & Mentors',
    niche: 'Tutorials',
    emoji: '🎓',
    giftLabel: 'Gift',
    tiers: [
      { icon: '☕', name: 'Study Coffee', tagline: 'Helped me pass!', amount: 50 },
      { icon: '🗒️', name: 'Cheat Sheet', tagline: 'Saved me hours', amount: 150 },
      { icon: '📖', name: 'Reference Book', tagline: 'Clear lessons', amount: 300 },
      { icon: '💡', name: 'Course Notes', tagline: 'Free education', amount: 500 },
      { icon: '🎓', name: 'Mentor Thanks', tagline: 'Career help', amount: 1000 },
      { icon: '🏆', name: 'Scholarship', tagline: 'Helps students', amount: 2500 },
    ],
  },
  {
    id: 'photo',
    label: 'Photo & Film',
    niche: 'Visuals',
    emoji: '📷',
    giftLabel: 'Roll',
    tiers: [
      { icon: '☕', name: 'Edit Coffee', tagline: 'Stunning shots!', amount: 75 },
      { icon: '🎞️', name: 'Film Roll', tagline: 'Keep shooting', amount: 200 },
      { icon: '🔋', name: 'Camera Battery', tagline: 'Longer shoots', amount: 400 },
      { icon: '📷', name: 'Lens Filter', tagline: 'Travel vlogs', amount: 750 },
      { icon: '🎬', name: 'Film Producer', tagline: 'Next short film', amount: 1500 },
      { icon: '🌟', name: 'Director Cut', tagline: 'Major backer', amount: 3000 },
    ],
  },
]

export const DEFAULT_CONFIG: GiftConfig = {
  name: 'Your Name',
  bio: '',
  upiId: 'yourname@upi',
  avatarUrl: '',
  avatar: DEFAULT_AVATAR,
  theme: 'light',
  borderRadius: DEFAULT_RADIUS,
  giftLabel: 'Gift',
  thankYouMessage: 'Thank you so much for your support! It genuinely keeps me going.',
  tiers: STARTER_PACKS[0].tiers,
  socials: {},
  layout: 'card',
  about: '',
  showcaseHeading: 'Things I Make',
  showcase: [],
}

export function clampBio(text: string): string {
  return text
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .slice(0, MAX_BIO_LINES)
    .join('\n')
    .slice(0, MAX_BIO_CHARS)
}

export function encodeConfig(config: GiftConfig): string {
  const compact = {
    n: config.name.trim().slice(0, 60),
    b: clampBio(config.bio.trim()),
    u: config.upiId.trim().slice(0, 80),
    a: config.avatarUrl.trim().slice(0, 8000) || undefined,
    av: config.avatar
      ? {
          m: config.avatar.mode,
          g: config.avatar.gender,
          fr: config.avatar.frameShape,
          sk: config.avatar.skinTone,
          fs: config.avatar.faceShape,
          hs: config.avatar.hairStyle,
          hc: config.avatar.hairColor,
          ey: config.avatar.eyeStyle,
          eb: config.avatar.eyebrowStyle,
          ebc: config.avatar.eyebrowColor,
          mo: config.avatar.mouthStyle,
          fh: config.avatar.facialHair,
          ms: config.avatar.mustache,
          fhc: config.avatar.facialHairColor,
          gl: config.avatar.glasses,
          hw: config.avatar.headwear,
          hp: config.avatar.headphones ? 1 : 0,
          er: config.avatar.earrings,
          np: config.avatar.nosePin,
          cs: config.avatar.clothingStyle,
          cc: config.avatar.clothingColor,
          bg: config.avatar.bgColor,
        }
      : undefined,
    th: config.theme,
    r: Math.max(MIN_RADIUS, Math.min(MAX_RADIUS, Math.round(config.borderRadius ?? DEFAULT_RADIUS))),
    gl: config.giftLabel.trim().slice(0, 20),
    ty: config.thankYouMessage.trim().slice(0, 160) || undefined,
    t: config.tiers.slice(0, MAX_TIERS).map((tier) => ({
      i: tier.icon.trim().slice(0, 4) || '🎁',
      n: tier.name.trim().slice(0, 28) || 'Gift',
      d: tier.tagline.trim().slice(0, 45),
      a: Math.max(1, Math.min(100000, Number(tier.amount) || 50)),
    })),
    s: Object.fromEntries(
      Object.entries(config.socials).filter(([, v]) => Boolean(v && v.trim()))
    ),
    ly: config.layout === 'creator' ? 'c' : undefined,
    ab: config.layout === 'creator' && config.about.trim() ? config.about.trim().slice(0, 320) : undefined,
    sh:
      config.layout === 'creator' && config.showcaseHeading.trim()
        ? config.showcaseHeading.trim().slice(0, 40)
        : undefined,
    sc:
      config.layout === 'creator' && config.showcase.length > 0
        ? config.showcase.slice(0, MAX_SHOWCASE_ITEMS).map((item) => ({
            i: item.icon.trim().slice(0, 300) || undefined,
            t: item.title.trim().slice(0, 60) || 'Project',
            d: item.description.trim().slice(0, MAX_SHOWCASE_DESC_CHARS),
            u: item.url.trim().slice(0, 200) || undefined,
            p: item.pinned ? 1 : undefined,
          }))
        : undefined,
  }
  return LZString.compressToEncodedURIComponent(JSON.stringify(compact))
}

export function decodeConfig(encoded: string | null): GiftConfig | null {
  if (!encoded) return null
  try {
    const json = LZString.decompressFromEncodedURIComponent(encoded)
    if (!json) return null
    const raw = JSON.parse(json)

    if (raw && typeof raw === 'object' && ('n' in raw || 'u' in raw || 't' in raw || 'th' in raw)) {
      const tiers: GiftTier[] = Array.isArray(raw.t)
        ? raw.t.slice(0, MAX_TIERS).map((item: { i?: string; n?: string; d?: string; a?: number }) => ({
            icon: String(item.i ?? '🎁').slice(0, 4),
            name: String(item.n ?? 'Gift').slice(0, 28),
            tagline: String(item.d ?? '').slice(0, 45),
            amount: Math.max(1, Math.min(100000, Number(item.a) || 50)),
          }))
        : DEFAULT_CONFIG.tiers

      return {
        name: String(raw.n ?? '').slice(0, 60),
        bio: clampBio(String(raw.b ?? '')),
        upiId: String(raw.u ?? '').trim(),
        avatarUrl: String(raw.a ?? ''),
        avatar: raw.av && typeof raw.av === 'object'
          ? {
              mode: (['initials', 'avatar', 'photo'].includes(raw.av.m) ? raw.av.m : 'initials') as AvatarMode,
              gender: (raw.av.g === 'female' ? 'female' : 'male') as AvatarGender,
              frameShape: (raw.av.fr === 'square' ? 'square' : 'circle') as AvatarFrameShape,
              skinTone: SKIN_TONES.some((s) => s.id === raw.av.sk) ? raw.av.sk : DEFAULT_AVATAR.skinTone,
              faceShape: (FACE_SHAPES.some((f) => f.id === raw.av.fs) ? raw.av.fs : DEFAULT_AVATAR.faceShape) as FaceShape,
              hairStyle: (HAIR_STYLES.some((h) => h.id === raw.av.hs) ? raw.av.hs : DEFAULT_AVATAR.hairStyle) as HairStyle,
              hairColor: typeof raw.av.hc === 'string' && (HAIR_COLORS.some((c) => c.id === raw.av.hc) || /^#[0-9a-fA-F]{6}$/.test(raw.av.hc)) ? raw.av.hc : DEFAULT_AVATAR.hairColor,
              eyeStyle: (EYE_STYLES.some((e) => e.id === raw.av.ey) ? raw.av.ey : DEFAULT_AVATAR.eyeStyle) as EyeStyle,
              eyebrowStyle: (EYEBROW_STYLES.some((e) => e.id === raw.av.eb) ? raw.av.eb : DEFAULT_AVATAR.eyebrowStyle) as EyebrowStyle,
              eyebrowColor: typeof raw.av.ebc === 'string' && (raw.av.ebc === 'match' || HAIR_COLORS.some((c) => c.id === raw.av.ebc) || /^#[0-9a-fA-F]{6}$/.test(raw.av.ebc)) ? raw.av.ebc : DEFAULT_AVATAR.eyebrowColor,
              mouthStyle: (MOUTH_STYLES.some((m) => m.id === raw.av.mo) ? raw.av.mo : DEFAULT_AVATAR.mouthStyle) as MouthStyle,
              facialHair: (FACIAL_HAIR_STYLES.some((f) => f.id === raw.av.fh) ? raw.av.fh : DEFAULT_AVATAR.facialHair) as FacialHairStyle,
              mustache: (MUSTACHE_STYLES.some((m) => m.id === raw.av.ms) ? raw.av.ms : raw.av.fh === 'mustache' ? 'classic' : DEFAULT_AVATAR.mustache) as MustacheStyle,
              facialHairColor: typeof raw.av.fhc === 'string' && (raw.av.fhc === 'match' || HAIR_COLORS.some((c) => c.id === raw.av.fhc) || /^#[0-9a-fA-F]{6}$/.test(raw.av.fhc)) ? raw.av.fhc : DEFAULT_AVATAR.facialHairColor,
              glasses: (GLASSES_STYLES.some((g) => g.id === raw.av.gl) ? raw.av.gl : DEFAULT_AVATAR.glasses) as GlassesStyle,
              headwear: (HEADWEAR_STYLES.some((h) => h.id === raw.av.hw) ? raw.av.hw : 'none') as HeadwearStyle,
              headphones: Boolean(raw.av.hp),
              earrings: (EARRING_STYLES.some((e) => e.id === raw.av.er) ? raw.av.er : 'none') as EarringStyle,
              nosePin: (NOSE_PIN_STYLES.some((n) => n.id === raw.av.np) ? raw.av.np : 'none') as NosePinStyle,
              clothingStyle: (CLOTHING_STYLES.some((c) => c.id === raw.av.cs) ? raw.av.cs : DEFAULT_AVATAR.clothingStyle) as ClothingStyle,
              clothingColor: typeof raw.av.cc === 'string' && (CLOTHING_COLORS.some((c) => c.id === raw.av.cc) || /^#[0-9a-fA-F]{6}$/.test(raw.av.cc)) ? raw.av.cc : DEFAULT_AVATAR.clothingColor,
              bgColor: String(raw.av.bg ?? DEFAULT_AVATAR.bgColor),
            }
          : raw.a
            ? { ...DEFAULT_AVATAR, mode: 'photo' }
            : DEFAULT_AVATAR,
        theme: resolveThemeId(raw.th),
        borderRadius: typeof raw.r === 'number' ? Math.max(MIN_RADIUS, Math.min(MAX_RADIUS, Math.round(raw.r))) : DEFAULT_RADIUS,
        giftLabel: String(raw.gl ?? 'Gift').slice(0, 20),
        thankYouMessage: String(raw.ty ?? DEFAULT_CONFIG.thankYouMessage).slice(0, 160),
        tiers: tiers.length >= MIN_TIERS ? tiers : DEFAULT_CONFIG.tiers,
        socials: raw.s && typeof raw.s === 'object' ? raw.s : {},
        layout: raw.ly === 'c' ? 'creator' : 'card',
        about: String(raw.ab ?? '').slice(0, 320),
        showcaseHeading: String(raw.sh ?? 'Things I Make').slice(0, 40),
        showcase: Array.isArray(raw.sc)
          ? raw.sc
              .slice(0, MAX_SHOWCASE_ITEMS)
              .map((item: { i?: string; t?: string; d?: string; u?: string; p?: number }) => ({
                icon: String(item.i ?? '').slice(0, 300),
                title: String(item.t ?? 'Project').slice(0, 60),
                description: String(item.d ?? '').slice(0, MAX_SHOWCASE_DESC_CHARS),
                url: String(item.u ?? '').slice(0, 200),
                pinned: Boolean(item.p),
              }))
          : [],
      }
    }

    if (raw.name && raw.upiId) {
      const legacyAmounts: number[] = Array.isArray(raw.amounts)
        ? raw.amounts.map(Number).filter((x: number) => x > 0)
        : [50, 150, 500]
      return {
        ...DEFAULT_CONFIG,
        name: String(raw.name).slice(0, 60),
        bio: clampBio(String(raw.bio ?? '')),
        upiId: String(raw.upiId).trim(),
        theme: resolveThemeId(raw.theme),
        giftLabel: String(raw.giftLabel ?? 'Gift').slice(0, 20),
        tiers: legacyAmounts.slice(0, MAX_TIERS).map((amt) => ({
          icon: '🎁',
          name: `₹${amt} Gift`,
          tagline: 'Direct UPI support',
          amount: amt,
        })),
      }
    }

    return null
  } catch {
    return null
  }
}

export function extractEncodedFromInput(input: string): string | null {
  const trimmed = input.trim()
  if (!trimmed) return null
  try {
    const url = new URL(trimmed)
    const d = url.searchParams.get('d')
    if (d) return d
  } catch {
    const match = trimmed.match(/[?&]d=([^&]+)/)
    if (match) return match[1]
  }
  return trimmed
}

export function isValidUpiId(upiId: string): boolean {
  return /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/.test(upiId.trim())
}

export function buildUpiUri(upiId: string, name: string, amount: number, note?: string): string {
  const params = new URLSearchParams({
    pa: upiId.trim(),
    pn: name.trim(),
    am: String(amount),
    cu: 'INR',
  })
  if (note && note.trim()) {
    params.set('tn', note.trim().slice(0, 100))
  }
  return `upi://pay?${params.toString()}`
}

export function normalizeUrl(url?: string): string | null {
  if (!url || !url.trim()) return null
  const trimmed = url.trim()
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `https://${trimmed}`
}
