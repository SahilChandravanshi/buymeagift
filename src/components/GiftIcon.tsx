import { useId } from 'react'
import { DEFAULT_GIFT_ICON, GiftIconStyle, resolveGiftIconId } from '@/lib/giftIcons'

type PaletteKey =
  | 'apricot'
  | 'berry'
  | 'coral'
  | 'crimson'
  | 'rose'
  | 'magenta'
  | 'orange'
  | 'amber'
  | 'gold'
  | 'yellow'
  | 'mint'
  | 'emerald'
  | 'teal'
  | 'sky'
  | 'indigo'
  | 'lavender'
  | 'cream'
  | 'frost'
  | 'brown'
  | 'espresso'
  | 'bronze'
  | 'slate'
  | 'charcoal'

interface PaletteTone {
  c1: string
  c2: string
  c3: string
  c4: string
  flat: string
  deep: string
  hi: string
}

const PALETTE: Record<PaletteKey, PaletteTone> = {
  apricot: { c1: '#ffbe7a', c2: '#ff8438', c3: '#d95314', c4: '#eb6a24', flat: '#ff8438', deep: '#d14d12', hi: '#ffdbad' },
  berry: { c1: '#ff6699', c2: '#ff1f64', c3: '#bf0b47', c4: '#d91656', flat: '#ff1f64', deep: '#b80b45', hi: '#ff99bb' },
  coral: { c1: '#ff8f80', c2: '#ff4f42', c3: '#cc2424', c4: '#e03333', flat: '#ff4f42', deep: '#c72222', hi: '#ffb8ad' },
  crimson: { c1: '#ff6680', c2: '#f51d47', c3: '#ad0a2d', c4: '#c9143a', flat: '#f01e46', deep: '#a80b2c', hi: '#ff99ab' },
  rose: { c1: '#ffaed0', c2: '#ff5c9e', c3: '#cc296e', c4: '#e03b80', flat: '#ff5c9e', deep: '#c7266a', hi: '#ffd1e6' },
  magenta: { c1: '#ff80e8', c2: '#f226c9', c3: '#a80a8c', c4: '#c416a6', flat: '#ed26c4', deep: '#a30b87', hi: '#ffb8f2' },
  orange: { c1: '#ffb35c', c2: '#ff7518', c3: '#cc4800', c4: '#e05b0e', flat: '#ff7518', deep: '#c44400', hi: '#ffd199' },
  amber: { c1: '#ffdb6e', c2: '#ffa214', c3: '#cc6400', c4: '#e07a0c', flat: '#ffa012', deep: '#c46000', hi: '#ffebad' },
  gold: { c1: '#ffe366', c2: '#ffba12', c3: '#cf7d00', c4: '#e3940c', flat: '#ffb812', deep: '#c77700', hi: '#fff09e' },
  yellow: { c1: '#fff585', c2: '#ffd41f', c3: '#d99600', c4: '#ebaa0e', flat: '#ffd21c', deep: '#cf8e00', hi: '#fff9b8' },
  mint: { c1: '#7cf7b8', c2: '#19cf77', c3: '#088c4e', c4: '#10a65f', flat: '#18c973', deep: '#08854a', hi: '#b0fcd6' },
  emerald: { c1: '#6bf2b8', c2: '#0abf6e', c3: '#047845', c4: '#079456', flat: '#09b869', deep: '#047342', hi: '#a8fae0' },
  teal: { c1: '#70f0eb', c2: '#0cc4c0', c3: '#047e82', c4: '#08999c', flat: '#0bbfbc', deep: '#04797d', hi: '#adf7f5' },
  sky: { c1: '#94dcff', c2: '#299eff', c3: '#0f5ec9', c4: '#1b74de', flat: '#269aff', deep: '#0e5ac2', hi: '#c4ecff' },
  indigo: { c1: '#99a6ff', c2: '#4f5eff', c3: '#2730bd', c4: '#3742d4', flat: '#4d5cff', deep: '#252eb5', hi: '#c4ccff' },
  lavender: { c1: '#d6b0ff', c2: '#9d5cff', c3: '#6324c7', c4: '#7a38db', flat: '#9957ff', deep: '#5f22bf', hi: '#e8d4ff' },
  cream: { c1: '#ffffff', c2: '#fcf5eb', c3: '#decbb3', c4: '#ebdcc8', flat: '#fbf4ea', deep: '#d4c0a7', hi: '#fffefd' },
  frost: { c1: '#ffffff', c2: '#e3f2ff', c3: '#a8cde8', c4: '#c2dff2', flat: '#e0f0fc', deep: '#99c2e0', hi: '#f5fbff' },
  brown: { c1: '#cc8c54', c2: '#9c5624', c3: '#632f0c', c4: '#7a3d14', flat: '#965222', deep: '#5e2c0b', hi: '#e3b084' },
  espresso: { c1: '#875840', c2: '#57311e', c3: '#2e170b', c4: '#402213', flat: '#542f1d', deep: '#2c160b', hi: '#a87a62' },
  bronze: { c1: '#f0ac73', c2: '#d17332', c3: '#8f4212', c4: '#a8531c', flat: '#cc6f2e', deep: '#8a3f10', hi: '#f7ca9e' },
  slate: { c1: '#e4ebf5', c2: '#9aa8bf', c3: '#5c6b85', c4: '#74839e', flat: '#94a3ba', deep: '#586780', hi: '#f2f6fc' },
  charcoal: { c1: '#657087', c2: '#343c4f', c3: '#171c29', c4: '#242b3b', flat: '#323a4c', deep: '#161b26', hi: '#818da6' },
}

const ICON_LINEAR_PALETTES: Record<string, PaletteKey[]> = {
  'ribbon-bow': ['berry', 'crimson'],
  'chocolate': ['berry', 'brown', 'espresso', 'gold'],
  'cupcake': ['gold', 'lavender', 'mint', 'sky', 'yellow'],
  'gift-box': ['apricot', 'berry', 'crimson', 'orange'],
  'bouquet': ['berry', 'cream', 'mint'],
  'crown': ['gold', 'orange'],
  'cutting-chai': ['apricot', 'cream', 'frost', 'orange'],
  'biscuit': ['gold'],
  'samosa': ['cream'],
  'chai-cup': ['apricot', 'brown', 'espresso'],
  'teapot': ['teal'],
  'chai-hamper': ['brown', 'coral', 'gold', 'orange'],
  'sparkle': ['gold', 'yellow'],
  'starlight': [],
  'diamond': ['indigo', 'sky'],
  'ruby-flame': [],
  'tiara': ['gold', 'indigo', 'lavender'],
  'trophy': ['espresso', 'gold'],
  'dev-coffee': ['brown', 'cream', 'espresso'],
  'bug-fix': ['charcoal'],
  'lightning': ['gold', 'yellow'],
  'server': ['charcoal', 'gold', 'mint', 'sky', 'slate'],
  'rocket': ['berry', 'charcoal', 'cream', 'slate'],
  'gold-medal': ['berry', 'indigo'],
  'espresso': ['bronze', 'charcoal', 'espresso', 'slate'],
  'bookmark': ['coral', 'gold', 'yellow'],
  'notebook': ['cream', 'gold', 'teal'],
  'fountain-pen': ['gold', 'indigo'],
  'paperback': ['coral', 'cream', 'gold', 'indigo'],
  'quill': ['cream', 'gold', 'mint'],
  'pencil': ['charcoal', 'cream', 'gold', 'rose', 'slate', 'yellow'],
  'sketchpad': ['charcoal', 'coral', 'cream', 'indigo', 'slate'],
  'paintbrush': ['brown', 'cream', 'slate', 'teal'],
  'palette': ['coral', 'cream', 'gold', 'lavender', 'mint', 'sky'],
  'framed-art': ['gold', 'mint', 'sky', 'yellow'],
  'gallery': ['cream', 'gold', 'slate'],
  'energy-can': ['charcoal', 'mint', 'slate', 'yellow'],
  'potion': ['brown', 'crimson', 'frost'],
  'gamepad': ['coral', 'cream', 'gold', 'indigo', 'mint', 'sky'],
  'fire-badge': ['orange', 'yellow'],
  'shield': ['gold', 'indigo', 'sky'],
  'legend-cup': ['gold', 'lavender', 'yellow'],
  'water-bottle': ['charcoal', 'cream', 'indigo', 'sky'],
  'banana': ['brown', 'gold', 'yellow'],
  'salad-bowl': ['cream', 'teal'],
  'dumbbell': ['charcoal', 'indigo', 'slate'],
  'boxing-glove': ['cream', 'crimson'],
  'champion-belt': ['charcoal', 'yellow'],
  'music-note': ['indigo', 'lavender'],
  'headphones': ['charcoal', 'coral', 'indigo'],
  'guitar': ['brown', 'espresso', 'orange'],
  'studio-mic': ['charcoal', 'indigo', 'slate'],
  'vinyl': ['slate'],
  'gold-record': ['yellow'],
  'coffee-mug': ['cream', 'sky'],
  'cheat-sheet': ['cream', 'gold', 'mint', 'slate'],
  'open-book': ['coral', 'cream', 'sky', 'slate'],
  'lightbulb': ['charcoal', 'orange', 'slate', 'yellow'],
  'grad-cap': ['charcoal', 'gold', 'indigo'],
  'diploma': ['brown', 'cream', 'crimson', 'gold'],
  'latte': ['brown', 'coral', 'cream', 'frost'],
  'film-roll': ['brown', 'charcoal', 'cream', 'gold', 'slate', 'yellow'],
  'battery': ['charcoal', 'mint', 'slate'],
  'camera': ['berry', 'charcoal', 'gold', 'indigo'],
  'clapperboard': ['charcoal', 'cream', 'slate'],
  'director-star': ['gold'],
  'spice-jar': ['brown', 'cream', 'crimson', 'frost', 'orange'],
  'masala-bowl': ['bronze', 'gold', 'orange'],
  'mithai': ['cream', 'crimson', 'gold', 'mint', 'orange', 'rose'],
  'chef-knife': ['espresso', 'gold', 'slate'],
  'platter': ['gold', 'slate'],
  'chef-hat': ['coral', 'cream'],
  'map-pin': ['coral'],
  'ticket': ['coral', 'cream', 'gold'],
  'compass': ['crimson', 'gold', 'indigo'],
  'tent': ['brown', 'charcoal', 'gold', 'mint'],
  'airplane': ['cream', 'indigo', 'sky'],
  'globe': ['mint'],
  'usb-plug': ['charcoal', 'indigo', 'sky', 'slate'],
  'keycap': ['cream', 'indigo', 'lavender'],
  'smartwatch': ['charcoal', 'coral', 'mint', 'sky', 'slate'],
  'laptop': ['cream', 'gold', 'indigo', 'mint', 'sky', 'slate', 'yellow'],
  'gpu': ['charcoal', 'gold', 'lavender', 'mint', 'sky', 'slate'],
  'chip': ['charcoal', 'gold', 'indigo', 'sky'],
  'laugh-badge': ['cream', 'espresso'],
  'popcorn': ['cream', 'crimson'],
  'stage-mic': ['charcoal', 'gold', 'slate'],
  'comedy-mask': ['espresso', 'gold'],
  'party-popper': ['coral', 'crimson', 'gold', 'lavender', 'mint', 'sky', 'yellow'],
  'spotlight': ['charcoal', 'gold', 'yellow'],
  'sunglasses': ['charcoal', 'gold', 'indigo', 'sky'],
  'wrist-watch': ['brown', 'cream', 'gold', 'yellow'],
  'sneaker': ['berry', 'cream', 'gold', 'mint', 'orange'],
  'tailored-suit': ['berry', 'charcoal', 'cream', 'gold', 'slate'],
  'shopping-bag': ['berry', 'gold', 'lavender'],
  'diamond-ring': ['gold', 'sky', 'yellow'],
  'scent-strip': ['amber', 'berry', 'cream', 'gold', 'lavender'],
  'decant-vial': ['amber', 'berry', 'charcoal', 'cream', 'frost', 'gold', 'rose', 'slate'],
  'travel-spray': ['amber', 'espresso', 'gold', 'lavender', 'rose', 'sky'],
  'perfume': ['berry', 'charcoal', 'cream', 'frost', 'gold'],
  'attar-bottle': ['gold'],
  'discovery-set': ['amber', 'berry', 'charcoal', 'cream', 'gold', 'indigo', 'magenta', 'sky'],
  'rupee-coin': ['cream'],
  'piggy-bank': ['charcoal', 'rose'],
  'savings-jar': ['frost', 'gold'],
  'candlestick': ['charcoal', 'coral', 'mint'],
  'market-bull': ['bronze', 'cream', 'yellow'],
  'vault': ['charcoal', 'cream', 'gold', 'indigo'],
  'sticky-note': ['gold', 'yellow'],
  'highlighter': ['charcoal', 'cream', 'mint', 'yellow'],
  'reading-lamp': ['charcoal', 'gold', 'yellow'],
  'book-stack': ['coral', 'cream', 'indigo', 'mint'],
  'hourglass': ['brown', 'frost', 'gold'],
  'owl-badge': ['brown', 'gold'],
  'heart': [],
  'plant': ['apricot', 'bronze', 'mint'],
  'envelope': ['cream', 'crimson'],
  'magic-wand': ['cream', 'gold', 'indigo'],
}

const ICON_RADIAL_PALETTES: Record<string, PaletteKey[]> = {
  'ribbon-bow': ['berry', 'crimson'],
  'cupcake': ['crimson', 'rose'],
  'gift-box': ['berry', 'crimson'],
  'bouquet': ['berry', 'crimson', 'gold', 'lavender', 'rose', 'yellow'],
  'crown': ['crimson', 'mint', 'sky', 'yellow'],
  'samosa': ['gold', 'mint'],
  'chai-cup': ['apricot'],
  'teapot': ['gold', 'teal'],
  'starlight': ['gold'],
  'ruby-flame': ['crimson', 'orange', 'yellow'],
  'tiara': ['gold', 'rose'],
  'bug-fix': ['charcoal', 'crimson'],
  'rocket': ['orange', 'sky', 'yellow'],
  'gold-medal': ['gold'],
  'potion': ['frost'],
  'fire-badge': ['charcoal'],
  'salad-bowl': ['coral', 'crimson', 'gold', 'mint'],
  'champion-belt': ['gold'],
  'vinyl': ['charcoal', 'coral', 'cream'],
  'gold-record': ['crimson', 'gold'],
  'coffee-mug': ['espresso'],
  'camera': ['indigo', 'sky'],
  'director-star': ['charcoal', 'slate'],
  'masala-bowl': ['cream', 'mint', 'orange', 'yellow'],
  'map-pin': ['coral', 'cream'],
  'compass': ['cream', 'gold'],
  'globe': ['sky'],
  'laugh-badge': ['sky', 'yellow'],
  'popcorn': ['cream', 'yellow'],
  'comedy-mask': ['coral'],
  'wrist-watch': ['gold', 'indigo'],
  'tailored-suit': ['crimson'],
  'scent-strip': ['berry', 'crimson'],
  'perfume': ['amber'],
  'attar-bottle': ['berry', 'emerald', 'gold'],
  'discovery-set': ['gold'],
  'rupee-coin': ['gold'],
  'piggy-bank': ['coral', 'gold', 'rose'],
  'savings-jar': ['gold', 'orange', 'yellow'],
  'market-bull': ['charcoal', 'espresso', 'gold'],
  'vault': ['amber', 'gold'],
  'owl-badge': ['brown', 'charcoal', 'cream'],
  'heart': ['berry'],
  'plant': ['mint'],
  'magic-wand': ['sky', 'yellow'],
}

interface GiftIconProps {
  id?: string | null
  style?: GiftIconStyle
  size?: number
  className?: string
  'aria-hidden'?: boolean
}

export function GiftIcon({
  id,
  style = '3d',
  size = 40,
  className = '',
  'aria-hidden': ariaHidden = true,
}: GiftIconProps) {
  const rawUid = useId()
  const uid = rawUid.replace(/:/g, '')
  const resolvedId = resolveGiftIconId(id)
  const is3d = style === '3d'

  const f = (key: PaletteKey) => (is3d ? `url(#${uid}-l-${key})` : PALETTE[key].flat)
  const r = (key: PaletteKey) => (is3d ? `url(#${uid}-r-${key})` : PALETTE[key].flat)
  const d = (key: PaletteKey) => PALETTE[key].deep
  const h = (key: PaletteKey) => PALETTE[key].hi

  // Soft diffused matte-clay highlight bloom (vibrant & natural, never harsh plastic gloss)
  const gl = (x: number, y: number, w: number, hVal: number, rx: number, rot?: number) =>
    is3d ? (
      <rect
        x={x}
        y={y}
        width={w}
        height={hVal}
        rx={rx}
        fill="#fffdf8"
        opacity="0.27"
        filter={`url(#${uid}-soft)`}
        transform={rot ? `rotate(${rot} ${x + w / 2} ${y + hVal / 2})` : undefined}
      />
    ) : null

  const usedLinear =
    ICON_LINEAR_PALETTES[resolvedId] ?? ICON_LINEAR_PALETTES[DEFAULT_GIFT_ICON] ?? ['apricot', 'berry']
  const usedRadial = ICON_RADIAL_PALETTES[resolvedId] ?? []

  const renderArtwork = () => {
    switch (resolvedId) {
    case 'ribbon-bow':
      return (
        <>
        {/* Sculpted Satin-Clay Gift Bow */}
                      <path d="M25.5 34 L13.5 53.5 L23 48.8 L28.5 55.5 L33.5 36.5 Z" fill={f('berry')} />
                      <path d="M38.5 34 L50.5 53.5 L41 48.8 L35.5 55.5 L30.5 36.5 Z" fill={is3d ? f('crimson') : d('berry')} />
                      {is3d && <path d="M25 35 L39 35 L36.5 41 L27.5 41 Z" fill="#6e0c28" opacity="0.28" />}
                      <path d="M31.5 28.5 C22.5 11, 6.5 13, 9.5 28.5 C11.8 39, 23.5 37.8, 31.5 33.5 Z" fill={r('berry')} />
                      <path d="M32.5 28.5 C41.5 11, 57.5 13, 54.5 28.5 C52.2 39, 40.5 37.8, 32.5 33.5 Z" fill={r('berry')} />
                      <path d="M28.5 29.5 C21.5 21.5, 14 22.5, 15.8 29 C17.4 33.5, 23.5 33.5, 28.5 31.2 Z" fill={d('berry')} opacity="0.58" />
                      <path d="M35.5 29.5 C42.5 21.5, 50 22.5, 48.2 29 C46.6 33.5, 40.5 33.5, 35.5 31.2 Z" fill={d('berry')} opacity="0.58" />
                      <rect x="25.2" y="23.2" width="13.6" height="14.2" rx="6" fill={r('crimson')} />
                      <path d="M28.2 25.2 C30.5 24, 33.5 24, 35.8 25.2" stroke={h('berry')} strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.55" />
                      {gl(14, 18.5, 8.5, 3, 1.5, -18)}
                      {gl(41.5, 18.5, 8.5, 3, 1.5, 18)}
        </>
      )
    case 'chocolate':
      return (
        <>
        {/* Artisan Unwrapped Milk Chocolate Bar with Beveled 3D Squares & Gold Foil */}
                      <rect x="15.5" y="7.5" width="33" height="47" rx="5.5" fill={f('espresso')} />
                      <rect x="18.5" y="10.5" width="12" height="10" rx="2.2" fill={f('brown')} />
                      <rect x="20.3" y="12.1" width="8.4" height="6.6" rx="1.3" fill={h('brown')} opacity="0.42" />
                      <rect x="33.5" y="10.5" width="12" height="10" rx="2.2" fill={f('brown')} />
                      <rect x="35.3" y="12.1" width="8.4" height="6.6" rx="1.3" fill={h('brown')} opacity="0.42" />
                      <rect x="18.5" y="22.8" width="12" height="10" rx="2.2" fill={f('brown')} />
                      <rect x="20.3" y="24.4" width="8.4" height="6.6" rx="1.3" fill={h('brown')} opacity="0.42" />
                      <rect x="33.5" y="22.8" width="12" height="10" rx="2.2" fill={f('brown')} />
                      <rect x="35.3" y="24.4" width="8.4" height="6.6" rx="1.3" fill={h('brown')} opacity="0.42" />
                      <path d="M13 33.5 L21 30.8 L31 32.2 L42 28.4 L51 29.4 L51 35.5 L13 40.5 Z" fill={f('gold')} />
                      <path d="M13 33.5 L21 30.8 L31 32.2 L42 28.4 L51 29.4" stroke={h('gold')} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.7" />
                      <path d="M13 36.2 L51 31.4 L51 51.5 C51 54.5 48.5 57 45.5 57 L18.5 57 C15.5 57 13 54.5 13 51.5 Z" fill={f('berry')} />
                      <path d="M13 46.5 L51 41.8 L51 46.2 L13 51 Z" fill={f('gold')} opacity="0.88" />
                      {is3d && <path d="M13 36.2 L51 31.4 L51 33.8 L13 38.6 Z" fill="#6e0c28" opacity="0.22" />}
                      {gl(17, 39.5, 13, 3, 1.5, -7)}
        </>
      )
    case 'cupcake':
      return (
        <>
        {/* Sculpted Bakery Cupcake with Layered Swirled Frosting & Cherry */}
                      <path d="M16 36 L48 36 L43.5 54.8 C43 56.8 41.2 58 39.2 58 L24.8 58 C22.8 58 21 56.8 20.5 54.8 Z" fill={f('gold')} />
                      <path d="M22.5 37 L24.5 57 M28.8 37 L29.6 57.5 M35.2 37 L34.4 57.5 M41.5 37 L39.5 57" stroke={d('gold')} strokeWidth="2" strokeLinecap="round" opacity="0.52" />
                      {is3d && <path d="M16 36 L48 36 L47 40.5 L17 40.5 Z" fill="#8f5306" opacity="0.24" />}
                      <path d="M12.5 33.5 C11.5 26.5, 19.5 23.5, 32 23.5 C44.5 23.5, 52.5 26.5, 51.5 33.5 C50.8 37.8, 44.5 39.5, 32 39.5 C19.5 39.5, 13.2 37.8, 12.5 33.5 Z" fill={r('rose')} />
                      <path d="M17.5 25.5 C17 19.8, 23.5 17.5, 32 17.5 C40.5 17.5, 47 19.8, 46.5 25.5 C46 29.2, 40.5 30.8, 32 30.8 C23.5 30.8, 18 29.2, 17.5 25.5 Z" fill={r('rose')} />
                      <path d="M23.5 19.5 C24 14.5, 28 12.5, 32 12.5 C36 12.5, 40 14.5, 40.5 19.5 C38 22, 26 22, 23.5 19.5 Z" fill={r('rose')} />
                      <rect x="20" y="31" width="4" height="1.8" rx="0.9" transform="rotate(-24 22 31.9)" fill={f('gold')} />
                      <rect x="40" y="30.5" width="4" height="1.8" rx="0.9" transform="rotate(20 42 31.4)" fill={f('sky')} />
                      <rect x="30" y="33.2" width="4" height="1.8" rx="0.9" transform="rotate(10 32 34.1)" fill={f('mint')} />
                      <rect x="24" y="24" width="3.8" height="1.7" rx="0.85" transform="rotate(18 25.9 24.8)" fill={f('yellow')} />
                      <rect x="37" y="24.2" width="3.8" height="1.7" rx="0.85" transform="rotate(-22 38.9 25)" fill={f('lavender')} />
                      <path d="M33.5 9.2 C36 6, 40.5 5, 43 6.2" stroke={f('mint')} strokeWidth="2.2" strokeLinecap="round" fill="none" />
                      <ellipse cx="40.5" cy="8.4" rx="4.2" ry="2.2" transform="rotate(-18 40.5 8.4)" fill={f('mint')} />
                      <circle cx="32" cy="13" r="5.6" fill={r('crimson')} />
                      {gl(29.2, 10.2, 3, 2.2, 1.1, -24)}
                      {gl(17, 29, 7, 2.4, 1.2, -10)}
        </>
      )
    case 'gift-box':
      return (
        <>
        {/* 3/4 Perspective Matte-Clay Gift Box (Apricot box + Berry crimson satin ribbon) */}
                      <path d="M12 29 L33 36.5 L33 56.5 C32 57 30.8 56.8 29.8 56.3 L14.5 49.5 C12.8 48.7 12 47.4 12 45.6 Z" fill={f('apricot')} />
                      <path d="M52 29 L33 36.5 L33 56.5 C34 57 35.2 56.8 36.2 56.3 L49.5 49.5 C51.2 48.7 52 47.4 52 45.6 Z" fill={is3d ? f('orange') : d('apricot')} />
                      <path d="M19.5 31.8 L25.8 34 L25.8 54.5 L19.5 51.7 Z" fill={f('berry')} />
                      <path d="M40 33.8 L46 31.4 L46 51.3 L40 54.3 Z" fill={is3d ? f('crimson') : d('berry')} />
                      {is3d && <path d="M12 29.5 L33 37 L52 29.5 L52 33 L33 40.5 L12 33 Z" fill="#6b2d14" opacity="0.22" />}
                      <path d="M9.5 22.8 L33 30.8 L33 38.2 L10.8 30.4 C10 30.1 9.5 29.3 9.5 28.4 Z" fill={f('apricot')} />
                      <path d="M54.5 22.8 L33 30.8 L33 38.2 L53.2 30.4 C54 30.1 54.5 29.3 54.5 28.4 Z" fill={is3d ? f('orange') : d('apricot')} />
                      <path d="M32 15.2 L53.6 22.4 C54.7 22.8 54.7 23.7 53.6 24.1 L33 31.3 L10.4 24.1 C9.3 23.7 9.3 22.8 10.4 22.4 Z" fill={h('apricot')} />
                      <path d="M19.2 19.4 L45.6 26.8 L40 28.9 L14 21.3 Z" fill={f('berry')} />
                      <path d="M44.5 19.3 L25.6 28.8 L19.2 26.5 L38.6 17.4 Z" fill={f('berry')} />
                      <path d="M19 26.2 L25.8 28.5 L25.8 35.8 L19 33.4 Z" fill={f('berry')} />
                      <path d="M40 28.5 L46.2 26.2 L46.2 33.3 L40 35.7 Z" fill={is3d ? f('crimson') : d('berry')} />
                      {is3d && <ellipse cx="32" cy="23.5" rx="11" ry="3.2" fill="#7a1230" opacity="0.22" />}
                      <path d="M31.5 22 C24 10, 13.5 11.5, 16.2 20.5 C17.8 25.5, 25.5 24.8, 31.5 23 Z" fill={r('berry')} />
                      <path d="M32.5 22 C40 10, 50.5 11.5, 47.8 20.5 C46.2 25.5, 38.5 24.8, 32.5 23 Z" fill={r('berry')} />
                      <path d="M29.5 21.8 C24.5 16.5, 19.5 17, 20.5 20.8 C21.5 23.2, 26 23.2, 29.5 22.2 Z" fill={d('berry')} opacity="0.48" />
                      <path d="M34.5 21.8 C39.5 16.5, 44.5 17, 43.5 20.8 C42.5 23.2, 38 23.2, 34.5 22.2 Z" fill={d('berry')} opacity="0.48" />
                      <rect x="27.8" y="17.8" width="8.4" height="7.6" rx="3.8" fill={r('crimson')} />
                      {gl(19, 14.5, 6.5, 2.5, 1.2, -16)}
                      {gl(38.5, 14.5, 6.5, 2.5, 1.2, 16)}
        </>
      )
    case 'bouquet':
      return (
        <>
        {/* Realistic Gift-Wrapped Flower Bouquet (Sculpted Blooms + Leaves + Ribbon Wrap) */}
                      <ellipse cx="16.5" cy="25" rx="6.5" ry="11.5" transform="rotate(-34 16.5 25)" fill={f('mint')} />
                      <ellipse cx="47.5" cy="25" rx="6.5" ry="11.5" transform="rotate(34 47.5 25)" fill={f('mint')} />
                      <ellipse cx="32" cy="12" rx="6" ry="9" fill={d('mint')} />
                      <circle cx="20.5" cy="23.5" r="8.2" fill={r('rose')} />
                      <path d="M17.2 23.5 C17.2 20.5, 21.5 19.2, 23.5 21.6 C25 23.4, 23 26.8, 20 26.2 C18.2 25.8, 18.2 23.2, 20.2 22.8" stroke={d('rose')} strokeWidth="1.7" strokeLinecap="round" fill="none" opacity="0.6" />
                      <circle cx="43.5" cy="23.5" r="8.2" fill={r('gold')} />
                      <path d="M40.5 23.5 C40.5 20.5, 44.8 19.2, 46.8 21.6 C48.2 23.4, 46.2 26.8, 43.2 26.2 C41.4 25.8, 41.4 23.2, 43.4 22.8" stroke={d('orange')} strokeWidth="1.7" strokeLinecap="round" fill="none" opacity="0.58" />
                      <circle cx="32" cy="16.5" r="9.2" fill={r('berry')} />
                      <path d="M28.2 16.5 C28.2 13, 33 11.6, 35.4 14.4 C37.2 16.5, 34.8 20.5, 31.4 19.8 C29.2 19.3, 29.2 16.2, 31.8 15.8" stroke={d('berry')} strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.55" />
                      <circle cx="32" cy="28.5" r="7.6" fill={r('lavender')} />
                      <circle cx="32" cy="28.5" r="2.7" fill={r('yellow')} />
                      <path d="M17.5 34.5 L46.5 34.5 L35.2 57 C34.3 58.6 29.7 58.6 28.8 57 Z" fill={f('cream')} />
                      <path d="M17.5 34.5 L32 41 L46.5 34.5 L44.5 38.5 L32 44.5 L19.5 38.5 Z" fill={d('cream')} opacity="0.5" />
                      <path d="M24 44 L40 44 L38.5 49 L25.5 49 Z" fill={f('berry')} />
                      <circle cx="32" cy="46.5" r="3" fill={r('crimson')} />
                      <path d="M29.5 46.5 C25 43.5, 22.5 46, 24.5 48.5 C26 50, 28.5 48.5, 29.5 47 Z" fill={f('berry')} />
                      <path d="M34.5 46.5 C39 43.5, 41.5 46, 39.5 48.5 C38 50, 35.5 48.5, 34.5 47 Z" fill={f('berry')} />
                      {gl(27, 11.5, 6, 2.5, 1.2, -18)}
        </>
      )
    case 'crown':
      return (
        <>
        {/* Sculpted 3D Royal Gold Crown with Inner Depth & Faceted Gems */}
                      <path d="M12.5 45 L16 24 L32 33 L48 24 L51.5 45 Z" fill={d('gold')} opacity="0.72" />
                      <path d="M10.5 46.5 L8.5 21.5 L21.5 31.5 L32 13.5 L42.5 31.5 L55.5 21.5 L53.5 46.5 C53 50.5 49.8 53 45.5 53 L18.5 53 C14.2 53 11 50.5 10.5 46.5 Z" fill={f('gold')} />
                      <path d="M11 45 C22 47.8, 42 47.8, 53 45 L52.5 50.2 C42 53.2, 22 53.2, 11.5 50.2 Z" fill={is3d ? f('orange') : d('gold')} opacity={is3d ? 0.52 : 0.85} />
                      <path d="M12 44.5 C22 47.2, 42 47.2, 52 44.5" stroke={h('gold')} strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.75" />
                      <circle cx="8.8" cy="19.8" r="3.6" fill={r('yellow')} />
                      <circle cx="32" cy="11.8" r="4.2" fill={r('yellow')} />
                      <circle cx="55.2" cy="19.8" r="3.6" fill={r('yellow')} />
                      <circle cx="32" cy="39" r="5.4" fill={d('gold')} opacity="0.65" />
                      <circle cx="32" cy="39" r="4.2" fill={r('crimson')} />
                      <circle cx="19.5" cy="40.2" r="3.8" fill={d('gold')} opacity="0.65" />
                      <circle cx="19.5" cy="40.2" r="2.9" fill={r('sky')} />
                      <circle cx="44.5" cy="40.2" r="3.8" fill={d('gold')} opacity="0.65" />
                      <circle cx="44.5" cy="40.2" r="2.9" fill={r('mint')} />
                      {gl(27, 21.5, 4, 8, 2, -16)}
        </>
      )
    case 'cutting-chai':
      return (
        <>
        {/* Fluted Indian Tapri Cutting Chai Glass */}
                      <path d="M24 14.5 C22.5 11, 26 9, 24.8 5.5 C27 8.5, 26.2 11.5, 24 14.5 Z" fill={f('apricot')} opacity="0.82" />
                      <path d="M32 13 C30.5 9.5, 34 7.5, 32.8 4 C35 7, 34.2 10, 32 13 Z" fill={f('apricot')} opacity="0.88" />
                      <path d="M40 15 C38.5 11.5, 42 9.5, 40.8 6 C43 9, 42.2 12, 40 15 Z" fill={f('apricot')} opacity="0.82" />
                      <path d="M17.5 18.5 L46.5 18.5 L42.5 53.5 C42 55.8 40 57.2 37.6 57.2 L26.4 57.2 C24 57.2 22 55.8 21.5 53.5 Z" fill={f('frost')} />
                      <path d="M20.2 26 L43.8 26 L40.6 52.5 C40.2 54.2 39 55 37.4 55 L26.6 55 C25 55 23.8 54.2 23.4 52.5 Z" fill={f('apricot')} />
                      <ellipse cx="32" cy="26" rx="11.8" ry="3.1" fill={f('cream')} />
                      <ellipse cx="32" cy="26.2" rx="9.5" ry="2" fill={f('orange')} opacity="0.45" />
                      <path d="M24.5 34 L25.6 53 M32 34 L32 53 M39.5 34 L38.4 53" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" opacity="0.42" />
                      <ellipse cx="32" cy="18.5" rx="14.5" ry="3.4" fill="none" stroke={h('frost')} strokeWidth="2.2" />
                      {gl(20.5, 24, 3.2, 20, 1.6, -5)}
        </>
      )
    case 'biscuit':
      return (
        <>
        <rect x="11" y="16" width="42" height="32" rx="9" fill={f('gold')} />
                              <rect x="15" y="20" width="34" height="24" rx="6" fill="none" stroke={d('gold')} strokeWidth="2" opacity="0.65" />
                              <circle cx="22" cy="27" r="2.2" fill={d('brown')} />
                              <circle cx="32" cy="27" r="2.2" fill={d('brown')} />
                              <circle cx="42" cy="27" r="2.2" fill={d('brown')} />
                              <circle cx="22" cy="37" r="2.2" fill={d('brown')} />
                              <circle cx="32" cy="37" r="2.2" fill={d('brown')} />
                              <circle cx="42" cy="37" r="2.2" fill={d('brown')} />
                              {gl(16, 19, 14, 3, 1.5)}
        </>
      )
    case 'samosa':
      return (
        <>
        {/* Golden Baked Indian Samosa with Crimped Crust & Mint Chutney */}
                      <path d="M32 10.5 C35.5 10.5, 38 12.8, 40 16.2 L54 45.5 C56.2 49.8, 53 54.5, 47.5 54.5 L16.5 54.5 C11 54.5, 7.8 49.8, 10 45.5 L24 16.2 C26 12.8, 28.5 10.5, 32 10.5 Z" fill={r('gold')} />
                      <path d="M32 12 L32 50" stroke={d('orange')} strokeWidth="2.4" strokeLinecap="round" opacity="0.32" />
                      <path d="M13.5 50.5 L50.5 50.5" stroke={d('gold')} strokeWidth="3.2" strokeLinecap="round" opacity="0.52" />
                      <circle cx="24" cy="36" r="1.9" fill={d('brown')} opacity="0.48" />
                      <circle cx="38.5" cy="39" r="2.1" fill={d('brown')} opacity="0.48" />
                      <circle cx="30" cy="26.5" r="1.6" fill={d('brown')} opacity="0.48" />
                      <ellipse cx="47.5" cy="51.5" rx="9" ry="4.8" fill={f('cream')} />
                      <ellipse cx="47.5" cy="50.5" rx="7" ry="3.2" fill={r('mint')} />
                      {gl(23.5, 22, 5, 11, 2.5, 24)}
        </>
      )
    case 'chai-cup':
      return (
        <>
        {/* Warm Terracotta Clay Chai Cup & Saucer */}
                      <path d="M23.5 18.5 C21.5 14, 25.5 11.5, 24 7.5 C26.8 11, 26 14.5, 23.5 18.5 Z" fill={f('apricot')} opacity="0.88" />
                      <path d="M31.5 17 C29.5 12, 33.8 9, 32 4.5 C35 8.5, 34.2 12.8, 31.5 17 Z" fill={f('apricot')} opacity="0.92" />
                      <path d="M39.5 18.5 C37.8 14.5, 41.2 12, 40 8.2 C42.4 11.4, 41.6 15, 39.5 18.5 Z" fill={f('apricot')} opacity="0.88" />
                      <ellipse cx="30" cy="50.5" rx="21.5" ry="7.2" fill={f('apricot')} />
                      <ellipse cx="30" cy="49.2" rx="16.2" ry="4.4" fill={d('apricot')} opacity="0.48" />
                      <path d="M44.5 29 C54.5 29, 55.5 42.5, 44 43.8" stroke={f('apricot')} strokeWidth="5.4" strokeLinecap="round" fill="none" />
                      <path d="M45 31.5 C51.2 31.5, 51.8 40.5, 44.5 41.5" stroke={d('apricot')} strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.45" />
                      <path d="M12.5 25 L47.5 25 L45.5 41.8 C44.5 48.2, 39 51.5, 30 51.5 C21 51.5, 15.5 48.2, 14.5 41.8 Z" fill={r('apricot')} />
                      <ellipse cx="30" cy="25" rx="17.5" ry="5.2" fill={h('apricot')} />
                      <ellipse cx="30" cy="25.3" rx="14.6" ry="3.8" fill={f('espresso')} />
                      <ellipse cx="30" cy="26.1" rx="12.2" ry="2.4" fill={f('brown')} opacity="0.65" />
                      {gl(17, 30, 4.5, 11, 2.2, -8)}
        </>
      )
    case 'teapot':
      return (
        <>
        <path d="M18 35 C11 33, 9 27, 11 22 C13 24, 15 27, 19 28" stroke={f('teal')} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                              <path d="M46 28 C55 28, 56 42, 46 43" stroke={f('teal')} strokeWidth="4.8" strokeLinecap="round" fill="none" />
                              <ellipse cx="32" cy="39" rx="17" ry="15" fill={r('teal')} />
                              <ellipse cx="32" cy="24" rx="10" ry="3.8" fill={d('teal')} />
                              <circle cx="32" cy="19" r="3.8" fill={r('gold')} />
                              <path d="M21 40 Q32 45 43 40" stroke={h('teal')} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.5" />
                              {gl(22, 31, 6, 10, 3, -18)}
        </>
      )
    case 'chai-hamper':
      return (
        <>
        <path d="M19 29 C19 14, 45 14, 45 29" stroke={f('brown')} strokeWidth="4.5" strokeLinecap="round" fill="none" />
                              <rect x="20" y="21" width="11" height="12" rx="3" fill={f('orange')} />
                              <rect x="33" y="19" width="11" height="14" rx="3" fill={f('coral')} />
                              <path d="M12 29 L52 29 L48 51 C47.5 53.5 45.2 55 42.5 55 L21.5 55 C18.8 55 16.5 53.5 16 51 Z" fill={f('gold')} />
                              <rect x="10" y="27" width="44" height="6.5" rx="3.2" fill={f('brown')} />
                              <path d="M18 39 L46 39 M19 46 L45 46" stroke={d('gold')} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                              <circle cx="32" cy="31" r="4" fill={f('coral')} />
                              {gl(16, 35, 10, 2.5, 1.2)}
        </>
      )
    case 'sparkle':
      return (
        <>
        <path d="M32 7 C34 21, 39 26, 53 28 C39 30, 34 35, 32 49 C30 35, 25 30, 11 28 C25 26, 30 21, 32 7 Z" fill={f('gold')} />
                              <path d="M48 10 C49 14, 51 16, 55 17 C51 18, 49 20, 48 24 C47 20, 45 18, 41 17 C45 16, 47 14, 48 10 Z" fill={f('yellow')} />
                              <path d="M16 39 C17 43, 19 45, 23 46 C19 47, 17 49, 16 53 C15 49, 13 47, 9 46 C13 45, 15 43, 16 39 Z" fill={f('yellow')} />
                              {gl(29, 18, 3, 8, 1.5)}
        </>
      )
    case 'starlight':
      return (
        <>
        {/* Plush Sculpted Matte-Gold 3D Star */}
                      <path d="M32 7.5 L39.2 22.2 L55.4 24.6 L43.7 36 L46.5 52.2 L32 44.5 L17.5 52.2 L20.3 36 L8.6 24.6 L24.8 22.2 Z" fill={r('gold')} stroke={r('gold')} strokeWidth="3.5" strokeLinejoin="round" />
                      <path d="M32 14 L36.8 24 L47.8 25.6 L39.8 33.4 L41.7 44.4 L32 39.2 L22.3 44.4 L24.2 33.4 L16.2 25.6 L27.2 24 Z" fill={h('yellow')} opacity="0.45" />
                      {gl(24, 21, 6.5, 3, 1.5, -24)}
        </>
      )
    case 'diamond':
      return (
        <>
        {/* Multi-Faceted 3D Sapphire Crystal */}
                      <polygon points="18,12 46,12 56.5,27 32,56.5 7.5,27" fill={f('sky')} />
                      <polygon points="21,12 43,12 40,26.5 24,26.5" fill={h('sky')} />
                      <polygon points="18,12 21,12 24,26.5 7.5,27" fill={f('sky')} />
                      <polygon points="43,12 46,12 56.5,27 40,26.5" fill={is3d ? f('indigo') : d('sky')} opacity="0.65" />
                      <polygon points="7.5,27 24,26.5 32,56.5" fill={d('sky')} opacity="0.72" />
                      <polygon points="24,26.5 40,26.5 32,56.5" fill={f('sky')} />
                      <polygon points="40,26.5 56.5,27 32,56.5" fill={d('indigo')} opacity="0.82" />
                      <polygon points="24,14 40,14 38,25 26,25" fill="#ffffff" opacity={is3d ? 0.3 : 0.25} />
        </>
      )
    case 'ruby-flame':
      return (
        <>
        {/* Sculpted Velvet-Crimson & Amber Flame */}
                      <path d="M33.5 7 C43 17.5, 51 26, 50 38.5 C49 49, 41.5 56, 32 56 C20.5 56, 14 48.5, 14 37.5 C14 28, 20.5 21.5, 24 17.5 C24 22.5, 27 25, 27 25 C27 16.5, 30.2 11.5, 33.5 7 Z" fill={r('crimson')} />
                      <path d="M32 24.5 C38.5 31, 41.5 36.5, 40.5 44 C39.5 50.5, 36.2 54, 32 54 C25.8 54, 22.5 49.5, 22.5 43 C22.5 36.5, 26.8 30, 32 24.5 Z" fill={r('orange')} />
                      <path d="M32 36.5 C35.5 40, 36.8 43.2, 36.5 47.5 C36.2 51, 34.2 53, 32 53 C28.8 53, 27 50.5, 27 47.2 C27 43.2, 29.2 40, 32 36.5 Z" fill={r('yellow')} />
                      {gl(21, 30, 4, 9, 2, -14)}
        </>
      )
    case 'tiara':
      return (
        <>
        <path d="M11 45 C11 33, 18 27, 23 33 L32 16 L41 33 C46 27, 53 33, 53 45 C53 48, 49 50, 32 50 C15 50, 11 48, 11 45 Z" fill={f('lavender')} />
                              <path d="M13 44 C20 47, 44 47, 51 44 L51 47 C44 50, 20 50, 13 47 Z" fill={f('gold')} />
                              <polygon points="32,22 37,32 32,40 27,32" fill={f('indigo')} />
                              <circle cx="19" cy="37" r="3" fill={r('rose')} />
                              <circle cx="45" cy="37" r="3" fill={r('rose')} />
                              <circle cx="32" cy="14" r="3.2" fill={r('gold')} />
                              {gl(29, 25, 2.5, 6, 1.2)}
        </>
      )
    case 'trophy':
      return (
        <>
        {/* Sculpted Golden Trophy Cup on Rich Espresso Base */}
                      <path d="M18 17.5 C8.5 17.5, 8.5 32, 19.5 34.5" stroke={f('gold')} strokeWidth="4.6" strokeLinecap="round" fill="none" />
                      <path d="M46 17.5 C55.5 17.5, 55.5 32, 44.5 34.5" stroke={f('gold')} strokeWidth="4.6" strokeLinecap="round" fill="none" />
                      <path d="M17.5 12 L46.5 12 L44.2 31 C43.2 39, 38.5 43, 32 43 C25.5 43, 20.8 39, 19.8 31 Z" fill={f('gold')} />
                      <ellipse cx="32" cy="12" rx="14.5" ry="3" fill={h('gold')} />
                      <ellipse cx="32" cy="12.2" rx="11.5" ry="1.8" fill={d('gold')} opacity="0.55" />
                      <rect x="28" y="42" width="8" height="8" fill={d('gold')} />
                      <rect x="19" y="49" width="26" height="7.5" rx="3.2" fill={f('espresso')} />
                      <rect x="24" y="51.4" width="16" height="2.8" rx="1.4" fill={f('gold')} />
                      <path d="M32 20.5 L34.2 25.3 L39.5 26 L35.5 29.5 L36.6 34.8 L32 32 L27.4 34.8 L28.5 29.5 L24.5 26 L29.8 25.3 Z" fill={h('yellow')} />
                      {gl(21.5, 17, 3.8, 14, 1.9)}
        </>
      )
    case 'dev-coffee':
      return (
        <>
        {/* Matte Porcelain Dev Coffee Cup with Warm Espresso Sleeve */}
                      <path d="M44.5 25 C52.5 25, 53 38.5, 43.8 39.5" stroke={f('cream')} strokeWidth="4.6" strokeLinecap="round" fill="none" />
                      <path d="M45 27.5 C49.5 27.5, 49.8 36.2, 44.2 37.2" stroke={d('cream')} strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.5" />
                      <path d="M16 17 L47 17 L43.2 52.5 C42.8 55.2, 38.5 57, 31.5 57 C24.5 57, 20.2 55.2, 19.8 52.5 Z" fill={f('cream')} />
                      <ellipse cx="31.5" cy="17" rx="15.5" ry="4.6" fill={h('cream')} />
                      <ellipse cx="31.5" cy="17.2" rx="13" ry="3.4" fill={f('espresso')} />
                      <ellipse cx="31.5" cy="17.9" rx="10.8" ry="2.2" fill={f('brown')} opacity="0.6" />
                      <path d="M17.7 30.5 C22.5 33.2, 40.5 33.2, 45.3 30.5 L43.7 46.8 C39.5 49.4, 23.5 49.4, 19.3 46.8 Z" fill={f('brown')} />
                      {is3d && <path d="M19.3 46.8 C23.5 49.4, 39.5 49.4, 43.7 46.8 L43.5 48.6 C39.5 51, 23.5 51, 19.5 48.6 Z" fill="#4a270d" opacity="0.18" />}
                      {gl(20.5, 23, 3.6, 24, 1.8, -3)}
        </>
      )
    case 'bug-fix':
      return (
        <>
        <path d="M16 26 L10 22 M14 35 L8 35 M16 44 L10 48 M48 26 L54 22 M50 35 L56 35 M48 44 L54 48" stroke={f('charcoal')} strokeWidth="3.2" strokeLinecap="round" />
                              <path d="M26 17 L22 10 M38 17 L42 10" stroke={f('charcoal')} strokeWidth="2.8" strokeLinecap="round" />
                              <circle cx="32" cy="21" r="9.5" fill={r('charcoal')} />
                              <ellipse cx="32" cy="38" rx="16" ry="17" fill={r('crimson')} />
                              <path d="M32 21 L32 55" stroke={f('charcoal')} strokeWidth="2.6" />
                              <circle cx="24" cy="33" r="3" fill={r('charcoal')} />
                              <circle cx="40" cy="33" r="3" fill={r('charcoal')} />
                              <circle cx="25" cy="44" r="2.6" fill={r('charcoal')} />
                              <circle cx="39" cy="44" r="2.6" fill={r('charcoal')} />
                              {gl(21, 26, 4.5, 9, 2, -20)}
        </>
      )
    case 'lightning':
      return (
        <>
        <path d="M36 8 L15 35 L29 35 L25 56 L49 27 L35 27 Z" fill={f('gold')} stroke={f('gold')} strokeWidth="2.5" strokeLinejoin="round" />
                              <path d="M34 14 L20 33 L30 33 L28 48 L43 29 L33 29 Z" fill={f('yellow')} opacity="0.65" />
                              {gl(26, 19, 3.5, 11, 1.8, 32)}
        </>
      )
    case 'server':
      return (
        <>
        <rect x="12" y="11" width="40" height="12.5" rx="4" fill={f('slate')} />
                              <rect x="12" y="26.5" width="40" height="12.5" rx="4" fill={f('slate')} />
                              <rect x="12" y="42" width="40" height="12.5" rx="4" fill={f('slate')} />
                              <circle cx="20" cy="17.2" r="2.5" fill={f('mint')} />
                              <circle cx="20" cy="32.7" r="2.5" fill={f('sky')} />
                              <circle cx="20" cy="48.2" r="2.5" fill={f('gold')} />
                              <rect x="28" y="15.7" width="18" height="3" rx="1.5" fill={f('charcoal')} opacity="0.45" />
                              <rect x="28" y="31.2" width="18" height="3" rx="1.5" fill={f('charcoal')} opacity="0.45" />
                              <rect x="28" y="46.7" width="18" height="3" rx="1.5" fill={f('charcoal')} opacity="0.45" />
                              {gl(15, 13, 14, 2, 1)}
                              {gl(15, 28.5, 14, 2, 1)}
                              {gl(15, 44, 14, 2, 1)}
        </>
      )
    case 'rocket':
      return (
        <>
        {/* Sculpted Matte-Clay Launch Rocket */}
                      <path d="M26.5 46 L32 57.5 L37.5 46 Z" fill={r('orange')} />
                      <path d="M29.2 46 L32 53.5 L34.8 46 Z" fill={r('yellow')} />
                      <path d="M21.5 35.5 L11 45 L15.5 49 L24 44.5 Z" fill={f('berry')} />
                      <path d="M42.5 35.5 L53 45 L48.5 49 L40 44.5 Z" fill={f('berry')} />
                      <path d="M32 6.5 C41.5 14, 44.5 26, 42.5 45 L21.5 45 C19.5 26, 22.5 14, 32 6.5 Z" fill={f('cream')} />
                      <path d="M32 6.5 C37.2 10.8, 40.2 15.5, 41.4 20.5 L22.6 20.5 C23.8 15.5, 26.8 10.8, 32 6.5 Z" fill={f('berry')} />
                      <circle cx="32" cy="30" r="6.6" fill={r('sky')} stroke={f('slate')} strokeWidth="2.8" />
                      <rect x="23.5" y="43.5" width="17" height="4.5" rx="2.2" fill={f('charcoal')} />
                      {gl(24.5, 22.5, 3.6, 15, 1.8, -5)}
        </>
      )
    case 'gold-medal':
      return (
        <>
        {/* Sculpted Gold Sponsor Medal with Berry & Indigo Ribbon */}
                      <path d="M19 7 L29.5 7 L34 26 L23.5 26 Z" fill={f('berry')} />
                      <path d="M45 7 L34.5 7 L30 26 L40.5 26 Z" fill={f('indigo')} />
                      <circle cx="32" cy="39.5" r="17" fill={r('gold')} />
                      <circle cx="32" cy="39.5" r="12.8" fill={d('gold')} opacity="0.4" />
                      <path d="M32 29.8 L34.8 35.6 L41.2 36.5 L36.6 41 L37.7 47.4 L32 44.4 L26.3 47.4 L27.4 41 L22.8 36.5 L29.2 35.6 Z" fill={h('yellow')} />
                      {gl(21, 30, 5.5, 8.5, 2.7, -24)}
        </>
      )
    case 'espresso':
      return (
        <>
        <ellipse cx="31" cy="50" rx="20" ry="5.5" fill={f('slate')} />
                              <path d="M45 28 C53 28, 53 40, 44 41" stroke={f('charcoal')} strokeWidth="4.5" strokeLinecap="round" fill="none" />
                              <path d="M15 24 L47 24 L44 43 C43 48 39 50 31 50 C23 50 19 48 18 43 Z" fill={f('charcoal')} />
                              <ellipse cx="31" cy="24" rx="16" ry="4" fill={f('espresso')} />
                              <ellipse cx="31" cy="24" rx="11" ry="2.2" fill={f('bronze')} opacity="0.8" />
                              {gl(19, 29, 3.5, 11, 1.8, -6)}
        </>
      )
    case 'bookmark':
      return (
        <>
        <path d="M19 11 C19 8.8 20.8 7 23 7 L41 7 C43.2 7 45 8.8 45 11 L45 53 L32 43.5 L19 53 Z" fill={f('coral')} />
                              <path d="M23 7 L41 7 L41 14 L23 14 Z" fill={f('gold')} opacity="0.9" />
                              <path d="M32 21 L34.2 25.5 L39 26.2 L35.5 29.5 L36.4 34.2 L32 31.8 L27.6 34.2 L28.5 29.5 L25 26.2 L29.8 25.5 Z" fill={f('yellow')} />
                              {gl(22, 17, 3, 20, 1.5)}
        </>
      )
    case 'notebook':
      return (
        <>
        <rect x="16" y="10" width="35" height="44" rx="5.5" fill={f('teal')} />
                              <rect x="16" y="10" width="7" height="44" rx="2.5" fill={d('teal')} />
                              <rect x="27" y="19" width="18" height="10" rx="2.5" fill={f('cream')} />
                              <path d="M30 23 L42 23 M30 26.5 L38 26.5" stroke={d('slate')} strokeWidth="1.8" strokeLinecap="round" />
                              <rect x="12" y="16" width="7" height="3.5" rx="1.7" fill={f('gold')} />
                              <rect x="12" y="25" width="7" height="3.5" rx="1.7" fill={f('gold')} />
                              <rect x="12" y="34" width="7" height="3.5" rx="1.7" fill={f('gold')} />
                              <rect x="12" y="43" width="7" height="3.5" rx="1.7" fill={f('gold')} />
                              {gl(25, 13, 18, 2.5, 1.2)}
        </>
      )
    case 'fountain-pen':
      return (
        <>
        <g transform="rotate(38 32 32)">
                                <rect x="26" y="8" width="12" height="27" rx="4" fill={f('indigo')} />
                                <rect x="25" y="32" width="14" height="5" rx="2" fill={f('gold')} />
                                <path d="M27 37 L37 37 L35 49 L32 56 L29 49 Z" fill={f('gold')} />
                                <line x1="32" y1="45" x2="32" y2="55" stroke={d('brown')} strokeWidth="1.6" />
                                <circle cx="32" cy="44" r="2" fill={d('brown')} />
                                {gl(28.5, 11, 3, 17, 1.5)}
                              </g>
        </>
      )
    case 'paperback':
      return (
        <>
        <rect x="14" y="11" width="36" height="43" rx="5" fill={f('indigo')} />
                              <path d="M19 46 L48 46 L48 53 C48 53.5 47 54 46 54 L19 54 C16.5 54 14 52 14 49.5 C14 47.5 16.5 46 19 46 Z" fill={f('cream')} />
                              <rect x="14" y="11" width="7" height="42" rx="3" fill={d('indigo')} />
                              <rect x="25" y="18" width="19" height="4.5" rx="2" fill={f('gold')} />
                              <rect x="25" y="26" width="14" height="3" rx="1.5" fill={h('indigo')} opacity="0.7" />
                              <rect x="37" y="46" width="5" height="10" rx="1.5" fill={f('coral')} />
                              {gl(24, 13.5, 16, 2.2, 1.1)}
        </>
      )
    case 'quill':
      return (
        <>
        <path d="M16 53 L28 38" stroke={f('gold')} strokeWidth="4" strokeLinecap="round" />
                              <path d="M22 45 C22 25, 34 10, 51 10 C51 27, 42 40, 22 45 Z" fill={f('mint')} />
                              <path d="M22 45 C32 34, 41 24, 49 12" stroke={f('cream')} strokeWidth="2.4" strokeLinecap="round" fill="none" />
                              <path d="M35 18 L39 24 M29 26 L34 31" stroke={d('mint')} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                              {gl(33, 18, 10, 3.5, 1.8, -38)}
        </>
      )
    case 'pencil':
      return (
        <>
        <g transform="rotate(40 32 32)">
                                <rect x="25" y="10" width="14" height="8" rx="3.5" fill={f('rose')} />
                                <rect x="25" y="17" width="14" height="5" fill={f('slate')} />
                                <rect x="25" y="22" width="14" height="22" fill={f('gold')} />
                                <rect x="29.5" y="22" width="5" height="22" fill={f('yellow')} opacity="0.55" />
                                <polygon points="25,44 39,44 32,56" fill={f('cream')} />
                                <polygon points="29.5,51.5 34.5,51.5 32,56" fill={f('charcoal')} />
                                {gl(27, 24, 2.5, 17, 1.2)}
                              </g>
        </>
      )
    case 'sketchpad':
      return (
        <>
        <rect x="13" y="12" width="38" height="42" rx="5" fill={f('cream')} />
                              <rect x="13" y="12" width="38" height="8" rx="4" fill={f('charcoal')} />
                              <circle cx="21" cy="12" r="2.2" fill={f('slate')} />
                              <circle cx="28" cy="12" r="2.2" fill={f('slate')} />
                              <circle cx="36" cy="12" r="2.2" fill={f('slate')} />
                              <circle cx="43" cy="12" r="2.2" fill={f('slate')} />
                              <path d="M20 42 C24 27, 32 27, 35 37 C38 45, 43 30, 45 27" stroke={f('indigo')} strokeWidth="3.2" strokeLinecap="round" fill="none" />
                              <circle cx="23" cy="27" r="3" fill={f('coral')} />
                              {gl(17, 23, 3, 18, 1.5)}
        </>
      )
    case 'paintbrush':
      return (
        <>
        <g transform="rotate(40 32 32)">
                                <path d="M28 9 C28 7 36 7 36 9 L35 34 L29 34 Z" fill={f('brown')} />
                                <rect x="27" y="32" width="10" height="7" rx="2" fill={f('slate')} />
                                <path d="M27 39 C25 46, 27 53, 32 56 C37 53, 39 46, 37 39 Z" fill={f('teal')} />
                                <path d="M27 39 L37 39 L36 45 L28 45 Z" fill={f('cream')} opacity="0.5" />
                                {gl(30, 12, 2.2, 16, 1.1)}
                              </g>
        </>
      )
    case 'palette':
      return (
        <>
        <path d="M32 12 C46 12, 54 21, 54 31 C54 38, 49 41, 44 41 C40 41, 39 44, 41 47 C43 50, 40 54, 33 54 C19 54, 10 44, 10 33 C10 20, 19 12, 32 12 Z" fill={f('cream')} />
                              <circle cx="21" cy="27" r="4.2" fill={f('coral')} />
                              <circle cx="31" cy="20" r="4.2" fill={f('gold')} />
                              <circle cx="42" cy="24" r="4.2" fill={f('mint')} />
                              <circle cx="44" cy="34" r="3.8" fill={f('sky')} />
                              <circle cx="22" cy="39" r="4" fill={f('lavender')} />
                              <circle cx="33" cy="45" r="4.2" fill={d('cream')} />
                              {gl(17, 17, 10, 3, 1.5, -24)}
        </>
      )
    case 'framed-art':
      return (
        <>
        <rect x="10" y="13" width="44" height="39" rx="5" fill={f('gold')} />
                              <rect x="16" y="19" width="32" height="27" rx="2.5" fill={f('sky')} />
                              <circle cx="25" cy="26" r="4" fill={f('yellow')} />
                              <path d="M16 46 L27 32 L35 41 L41 35 L48 46 Z" fill={f('mint')} />
                              <path d="M16 46 L27 32 L33 46 Z" fill={d('mint')} opacity="0.5" />
                              {gl(13, 15, 18, 2.5, 1.2)}
        </>
      )
    case 'gallery':
      return (
        <>
        <polygon points="32,10 54,23 10,23" fill={f('cream')} />
                              <rect x="10" y="23" width="44" height="4.5" rx="2" fill={f('slate')} />
                              <rect x="15" y="27.5" width="6" height="19" rx="1.5" fill={f('cream')} />
                              <rect x="29" y="27.5" width="6" height="19" rx="1.5" fill={f('cream')} />
                              <rect x="43" y="27.5" width="6" height="19" rx="1.5" fill={f('cream')} />
                              <rect x="11" y="46.5" width="42" height="4.5" rx="2" fill={f('slate')} />
                              <rect x="8" y="50.5" width="48" height="4.5" rx="2" fill={f('gold')} />
                              {gl(20, 18, 14, 2.2, 1.1, -24)}
        </>
      )
    case 'energy-can':
      return (
        <>
        <rect x="19" y="12" width="26" height="42" rx="6" fill={f('mint')} />
                              <ellipse cx="32" cy="13.5" rx="11.5" ry="3.2" fill={f('slate')} />
                              <ellipse cx="32" cy="13.5" rx="7" ry="1.8" fill={d('slate')} />
                              <rect x="19" y="22" width="26" height="22" fill={f('charcoal')} opacity="0.88" />
                              <path d="M34 25 L26 34 L31.5 34 L30 42 L38 32 L32.5 32 Z" fill={f('yellow')} />
                              {gl(22, 17, 3, 28, 1.5)}
        </>
      )
    case 'potion':
      return (
        <>
        <rect x="27" y="9" width="10" height="7" rx="2.5" fill={f('brown')} />
                              <rect x="25" y="15" width="14" height="5" rx="2.5" fill={f('frost')} />
                              <circle cx="32" cy="38" r="17" fill={r('frost')} />
                              <path d="M16.5 38 C16.5 46.8, 23.4 53.5, 32 53.5 C40.6 53.5, 47.5 46.8, 47.5 38 C42 35, 22 41, 16.5 38 Z" fill={f('crimson')} />
                              <circle cx="27" cy="44" r="2.2" fill={h('rose')} opacity="0.8" />
                              <circle cx="37" cy="41" r="1.7" fill={h('rose')} opacity="0.8" />
                              <circle cx="32" cy="48" r="1.4" fill={h('rose')} opacity="0.8" />
                              {gl(21, 29, 4.5, 10, 2.2, -22)}
        </>
      )
    case 'gamepad':
      return (
        <>
        <path d="M19 20 L45 20 C52 20, 56 27, 55 37 C54 45, 50 49, 45 48 C41 47, 39 41, 36 41 L28 41 C25 41, 23 47, 19 48 C14 49, 10 45, 9 37 C8 27, 12 20, 19 20 Z" fill={f('indigo')} />
                              <path d="M21 27 L21 35 M17 31 L25 31" stroke={f('cream')} strokeWidth="3.2" strokeLinecap="round" />
                              <circle cx="43" cy="27.5" r="2.3" fill={f('coral')} />
                              <circle cx="47" cy="31.5" r="2.3" fill={f('mint')} />
                              <circle cx="43" cy="35.5" r="2.3" fill={f('gold')} />
                              <circle cx="39" cy="31.5" r="2.3" fill={f('sky')} />
                              {gl(17, 22, 16, 2.8, 1.4)}
        </>
      )
    case 'fire-badge':
      return (
        <>
        <circle cx="32" cy="32" r="22" fill={r('charcoal')} />
                              <circle cx="32" cy="32" r="18.5" fill="none" stroke={f('orange')} strokeWidth="2.5" />
                              <path d="M33 17 C39 23, 43 28, 42 35 C41 41, 37 45, 32 45 C26 45, 22 41, 22 35 C22 30, 25 26, 27 24 C27 27, 29 28, 29 28 C29 23, 31 20, 33 17 Z" fill={f('orange')} />
                              <path d="M32 29 C35 32, 37 35, 36 39 C36 42, 34 44, 32 44 C29 44, 27 42, 27 38 C27 35, 29 32, 32 29 Z" fill={f('yellow')} />
                              {gl(20, 18, 8, 3, 1.5, -35)}
        </>
      )
    case 'shield':
      return (
        <>
        <path d="M32 9 L51 16 L50 32 C49 43, 41 51, 32 55 C23 51, 15 43, 14 32 L13 16 Z" fill={f('indigo')} />
                              <path d="M32 13 L46.5 18.5 L45.8 31.5 C45 40.5, 39 47, 32 50.5 C25 47, 19 40.5, 18.2 31.5 L17.5 18.5 Z" fill={f('sky')} />
                              <path d="M32 22 L34.6 27.6 L40.6 28.4 L36.2 32.6 L37.3 38.6 L32 35.7 L26.7 38.6 L27.8 32.6 L23.4 28.4 L29.4 27.6 Z" fill={f('gold')} />
                              {gl(20, 19, 4, 14, 2, -10)}
        </>
      )
    case 'legend-cup':
      return (
        <>
        <path d="M18 18 C10 18, 10 31, 19 33" stroke={f('lavender')} strokeWidth="4.2" strokeLinecap="round" fill="none" />
                              <path d="M46 18 C54 18, 54 31, 45 33" stroke={f('lavender')} strokeWidth="4.2" strokeLinecap="round" fill="none" />
                              <path d="M18 13 L46 13 L44 30 C43 38, 38.5 42, 32 42 C25.5 42, 21 38, 20 30 Z" fill={f('lavender')} />
                              <rect x="28.5" y="41" width="7" height="8" fill={f('gold')} />
                              <rect x="19" y="48" width="26" height="6.5" rx="3" fill={f('gold')} />
                              <polygon points="32,19 38,27 32,35 26,27" fill={f('yellow')} />
                              {gl(22, 17, 3.5, 13, 1.8)}
        </>
      )
    case 'water-bottle':
      return (
        <>
        <rect x="26" y="8" width="12" height="6" rx="2.5" fill={f('charcoal')} />
                              <rect x="21" y="13" width="22" height="6" rx="3" fill={f('indigo')} />
                              <rect x="19" y="18" width="26" height="36" rx="7" fill={f('sky')} />
                              <rect x="22" y="27" width="20" height="16" rx="3" fill={f('cream')} opacity="0.35" />
                              <path d="M32 29 C35 33, 37 35.5, 37 38 C37 40.8, 34.8 43, 32 43 C29.2 43, 27 40.8, 27 38 C27 35.5, 29 33, 32 29 Z" fill={f('cream')} />
                              {gl(22, 21, 3, 24, 1.5)}
        </>
      )
    case 'banana':
      return (
        <>
        <path d="M44 12 C48 25, 43 43, 23 49 C16 51, 11 49, 11 45 C11 42, 16 40, 22 37 C32 32, 38 23, 40 13 C40.5 10.5, 43 10, 44 12 Z" fill={f('yellow')} />
                              <path d="M44 12 C48 25, 43 43, 23 49 C29 44, 37 36, 42 18 Z" fill={f('gold')} opacity="0.65" />
                              <path d="M40 13 L43 8 L46 10 L44 14 Z" fill={f('brown')} />
                              {gl(26, 36, 11, 3, 1.5, -36)}
        </>
      )
    case 'salad-bowl':
      return (
        <>
        <circle cx="22" cy="27" r="9" fill={r('mint')} />
                              <circle cx="34" cy="23" r="10" fill={r('mint')} />
                              <circle cx="43" cy="28" r="8.5" fill={d('mint')} />
                              <circle cx="27" cy="25" r="4" fill={r('crimson')} />
                              <circle cx="40" cy="25" r="3.5" fill={r('gold')} />
                              <circle cx="33" cy="28" r="3.2" fill={r('coral')} />
                              <path d="M11 31 L53 31 C52 45, 44 53, 32 53 C20 53, 12 45, 11 31 Z" fill={f('cream')} />
                              <rect x="11" y="29.5" width="42" height="4.5" rx="2.2" fill={f('teal')} />
                              {gl(17, 38, 6, 9, 3, -24)}
        </>
      )
    case 'dumbbell':
      return (
        <>
        <g transform="rotate(-24 32 32)">
                                <rect x="20" y="29" width="24" height="6" rx="3" fill={f('slate')} />
                                <rect x="13" y="19" width="9" height="26" rx="4" fill={f('indigo')} />
                                <rect x="8" y="23" width="6" height="18" rx="3" fill={f('charcoal')} />
                                <rect x="42" y="19" width="9" height="26" rx="4" fill={f('indigo')} />
                                <rect x="50" y="23" width="6" height="18" rx="3" fill={f('charcoal')} />
                                {gl(15.5, 22, 2.5, 12, 1.2)}
                                {gl(44.5, 22, 2.5, 12, 1.2)}
                              </g>
        </>
      )
    case 'boxing-glove':
      return (
        <>
        <rect x="20" y="42" width="24" height="11" rx="4" fill={f('cream')} />
                              <rect x="24" y="45" width="16" height="4.5" rx="2" fill={f('crimson')} opacity="0.8" />
                              <path d="M16 26 C16 15, 25 11, 36 11 C46 11, 51 18, 51 28 C51 37, 45 43, 37 43 L22 43 C17 43, 16 36, 16 26 Z" fill={f('crimson')} />
                              <path d="M13 28 C13 23, 18 22, 22 25 L23 36 C17 37, 13 33, 13 28 Z" fill={d('crimson')} />
                              {gl(25, 16, 13, 4.5, 2.2, -10)}
        </>
      )
    case 'champion-belt':
      return (
        <>
        <rect x="8" y="24" width="48" height="18" rx="6" fill={f('charcoal')} />
                              <circle cx="15" cy="33" r="4.5" fill={r('gold')} />
                              <circle cx="49" cy="33" r="4.5" fill={r('gold')} />
                              <ellipse cx="32" cy="33" rx="13" ry="11.5" fill={r('gold')} />
                              <ellipse cx="32" cy="33" rx="9" ry="7.8" fill={d('gold')} opacity="0.5" />
                              <path d="M32 26.5 L34 30.8 L38.6 31.4 L35.2 34.6 L36 39.2 L32 37 L28 39.2 L28.8 34.6 L25.4 31.4 L30 30.8 Z" fill={f('yellow')} />
                              {gl(24, 25, 8, 3, 1.5, -18)}
        </>
      )
    case 'music-note':
      return (
        <>
        <path d="M25 44 L25 18 L48 13 L48 39" stroke={f('indigo')} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                              <path d="M25 25 L48 20" stroke={f('lavender')} strokeWidth="4.5" strokeLinecap="round" />
                              <ellipse cx="20" cy="45" rx="8" ry="6.2" transform="rotate(-16 20 45)" fill={f('lavender')} />
                              <ellipse cx="43" cy="40" rx="8" ry="6.2" transform="rotate(-16 43 40)" fill={f('lavender')} />
                              {gl(16, 42.5, 5, 2.2, 1.1, -18)}
                              {gl(39, 37.5, 5, 2.2, 1.1, -18)}
        </>
      )
    case 'headphones':
      return (
        <>
        <path d="M14 35 L14 29 C14 17, 22 11, 32 11 C42 11, 50 17, 50 29 L50 35" stroke={f('indigo')} strokeWidth="5.5" strokeLinecap="round" fill="none" />
                              <rect x="9" y="30" width="11" height="19" rx="5.5" fill={f('coral')} />
                              <rect x="44" y="30" width="11" height="19" rx="5.5" fill={f('coral')} />
                              <rect x="17" y="32" width="4.5" height="15" rx="2.2" fill={f('charcoal')} />
                              <rect x="42.5" y="32" width="4.5" height="15" rx="2.2" fill={f('charcoal')} />
                              {gl(11.5, 33, 2.5, 9, 1.2)}
                              {gl(46.5, 33, 2.5, 9, 1.2)}
        </>
      )
    case 'guitar':
      return (
        <>
        <g transform="rotate(38 32 32)">
                                <rect x="29.5" y="7" width="5" height="23" rx="2" fill={f('espresso')} />
                                <rect x="27.5" y="6" width="9" height="6" rx="2" fill={f('brown')} />
                                <path d="M24 27 C19 27, 17 34, 21 38 C16 43, 18 54, 32 54 C46 54, 48 43, 43 38 C47 34, 45 27, 40 27 Z" fill={f('orange')} />
                                <circle cx="32" cy="39" r="4.8" fill={f('espresso')} />
                                <rect x="26.5" y="46.5" width="11" height="3" rx="1.5" fill={f('espresso')} />
                                {gl(22, 41, 3.5, 9, 1.8, -14)}
                              </g>
        </>
      )
    case 'studio-mic':
      return (
        <>
        <rect x="23" y="10" width="18" height="27" rx="9" fill={f('slate')} />
                              <path d="M25 18 L39 18 M24 23 L40 23 M25 28 L39 28" stroke={f('charcoal')} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
                              <path d="M17 28 C17 38, 23 44, 32 44 C41 44, 47 38, 47 28" stroke={f('indigo')} strokeWidth="4" strokeLinecap="round" fill="none" />
                              <line x1="32" y1="44" x2="32" y2="52" stroke={f('charcoal')} strokeWidth="4.2" strokeLinecap="round" />
                              <rect x="21" y="50" width="22" height="5" rx="2.5" fill={f('charcoal')} />
                              {gl(26, 13, 3, 13, 1.5)}
        </>
      )
    case 'vinyl':
      return (
        <>
        <circle cx="32" cy="32" r="22" fill={r('charcoal')} />
                              <circle cx="32" cy="32" r="17" fill="none" stroke={f('slate')} strokeWidth="1.2" opacity="0.4" />
                              <circle cx="32" cy="32" r="13" fill="none" stroke={f('slate')} strokeWidth="1.2" opacity="0.4" />
                              <circle cx="32" cy="32" r="8.5" fill={r('coral')} />
                              <circle cx="32" cy="32" r="2.8" fill={r('cream')} />
                              {gl(17, 18, 8, 3, 1.5, -40)}
        </>
      )
    case 'gold-record':
      return (
        <>
        <circle cx="32" cy="32" r="22" fill={r('gold')} />
                              <circle cx="32" cy="32" r="17" fill="none" stroke={d('gold')} strokeWidth="1.4" opacity="0.55" />
                              <circle cx="32" cy="32" r="13" fill="none" stroke={d('gold')} strokeWidth="1.4" opacity="0.55" />
                              <circle cx="32" cy="32" r="8.5" fill={r('crimson')} />
                              <path d="M32 26.5 L33.5 30 L37 30.5 L34.4 33 L35 36.5 L32 34.8 L29 36.5 L29.6 33 L27 30.5 L30.5 30 Z" fill={f('yellow')} />
                              {gl(18, 18, 9, 3.2, 1.6, -40)}
        </>
      )
    case 'coffee-mug':
      return (
        <>
        <path d="M26 14 C24 10, 29 8, 27 4" stroke={f('cream')} strokeWidth="2.3" strokeLinecap="round" fill="none" opacity="0.7" />
                              <path d="M35 13 C33 9, 38 7, 36 3" stroke={f('cream')} strokeWidth="2.3" strokeLinecap="round" fill="none" opacity="0.7" />
                              <path d="M44 26 C53 26, 54 41, 44 43" stroke={f('sky')} strokeWidth="5" strokeLinecap="round" fill="none" />
                              <rect x="14" y="21" width="32" height="33" rx="7" fill={f('sky')} />
                              <ellipse cx="30" cy="22.5" rx="14" ry="3.5" fill={r('espresso')} />
                              <path d="M23 36 L28 41 L38 31" stroke={f('cream')} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                              {gl(17.5, 26, 3.5, 19, 1.8)}
        </>
      )
    case 'cheat-sheet':
      return (
        <>
        <rect x="14" y="13" width="36" height="42" rx="5.5" fill={f('cream')} />
                              <rect x="23" y="8" width="18" height="8.5" rx="3.5" fill={f('gold')} />
                              <circle cx="32" cy="11.5" r="2" fill={d('gold')} />
                              <path d="M20 26 L23 29 L28 23" stroke={f('mint')} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                              <rect x="31" y="25" width="13" height="3" rx="1.5" fill={f('slate')} />
                              <path d="M20 35 L23 38 L28 32" stroke={f('mint')} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                              <rect x="31" y="34" width="13" height="3" rx="1.5" fill={f('slate')} />
                              <path d="M20 44 L23 47 L28 41" stroke={f('mint')} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                              <rect x="31" y="43" width="10" height="3" rx="1.5" fill={f('slate')} />
                              {gl(17, 16, 4, 18, 2)}
        </>
      )
    case 'open-book':
      return (
        <>
        <path d="M8 18 C16 15, 26 16, 32 21 C38 16, 48 15, 56 18 L56 48 C48 45, 38 46, 32 51 C26 46, 16 45, 8 48 Z" fill={f('sky')} />
                              <path d="M11 16 C18 14, 26 15, 32 20 L32 48 C26 43, 18 42, 11 44 Z" fill={f('cream')} />
                              <path d="M53 16 C46 14, 38 15, 32 20 L32 48 C38 43, 46 42, 53 44 Z" fill={h('cream')} />
                              <path d="M15 24 L27 25 M15 30 L27 31 M15 36 L25 37" stroke={f('slate')} strokeWidth="2" strokeLinecap="round" opacity="0.65" />
                              <path d="M37 25 L49 24 M37 31 L49 30 M37 37 L47 36" stroke={f('slate')} strokeWidth="2" strokeLinecap="round" opacity="0.65" />
                              <path d="M40 16 L40 28 L43 25 L46 28 L46 15.5 Z" fill={f('coral')} />
                              {gl(14, 18, 8, 2.5, 1.2)}
        </>
      )
    case 'lightbulb':
      return (
        <>
        <path d="M32 9 C21 9, 15 17, 15 26 C15 33, 20 37, 23 42 L41 42 C44 37, 49 33, 49 26 C49 17, 43 9, 32 9 Z" fill={f('yellow')} />
                              <path d="M27 34 L27 27 C27 25, 37 25, 37 27 L37 34" stroke={f('orange')} strokeWidth="2.4" strokeLinecap="round" fill="none" />
                              <rect x="23" y="42" width="18" height="5" rx="2.5" fill={f('slate')} />
                              <rect x="25" y="48" width="14" height="4.5" rx="2.2" fill={f('charcoal')} />
                              <path d="M28 52.5 L36 52.5 C36 55, 28 55, 28 52.5 Z" fill={f('slate')} />
                              {gl(20, 15, 5, 11, 2.5, -24)}
        </>
      )
    case 'grad-cap':
      return (
        <>
        <path d="M18 32 L18 45 C18 49, 25 52, 32 52 C39 52, 46 49, 46 45 L46 32 Z" fill={f('indigo')} />
                              <polygon points="32,14 58,26 32,38 6,26" fill={f('charcoal')} />
                              <path d="M51 29 L51 43" stroke={f('gold')} strokeWidth="3" strokeLinecap="round" />
                              <circle cx="51" cy="45" r="3.8" fill={f('gold')} />
                              <circle cx="32" cy="26" r="3" fill={f('gold')} />
                              {gl(21, 21, 12, 2.5, 1.2, -24)}
        </>
      )
    case 'diploma':
      return (
        <>
        <g transform="rotate(-24 32 32)">
                                <rect x="10" y="21" width="44" height="22" rx="6" fill={f('cream')} />
                                <ellipse cx="13" cy="32" rx="4.5" ry="11" fill={d('cream')} />
                                <ellipse cx="13" cy="32" rx="2.2" ry="6" fill={f('brown')} opacity="0.45" />
                                <rect x="29" y="20" width="8" height="24" rx="2" fill={f('crimson')} />
                                <circle cx="33" cy="32" r="5" fill={f('gold')} />
                                <path d="M30 43 L27 52 L33 48 L39 52 L36 43 Z" fill={f('crimson')} />
                                {gl(19, 24, 18, 2.8, 1.4)}
                              </g>
        </>
      )
    case 'latte':
      return (
        <>
        <path d="M36 6 L33 21" stroke={f('coral')} strokeWidth="3.5" strokeLinecap="round" />
                              <path d="M18 19 L46 19 L42 53 C41.6 55, 40 56, 38 56 L26 56 C24 56, 22.4 55, 22 53 Z" fill={f('frost')} />
                              <path d="M20.5 34 L43.5 34 L41 52.5 C40.7 54, 39.4 54.8, 37.8 54.8 L26.2 54.8 C24.6 54.8, 23.3 54, 23 52.5 Z" fill={f('brown')} />
                              <path d="M19.5 24 L44.5 24 L43.5 35 L20.5 35 Z" fill={f('cream')} />
                              <rect x="24" y="26" width="6.5" height="6.5" rx="1.8" fill="#ffffff" opacity="0.6" transform="rotate(-10 27 29)" />
                              <rect x="33" y="27" width="6.5" height="6.5" rx="1.8" fill="#ffffff" opacity="0.6" transform="rotate(14 36 30)" />
                              {gl(21, 24, 3, 22, 1.5, -4)}
        </>
      )
    case 'film-roll':
      return (
        <>
        <path d="M36 22 L53 22 C54.5 22, 55.5 23, 55.5 24.5 L55.5 41 C55.5 42.5, 54.5 43.5, 53 43.5 L49 43.5 L45 47 L36 47 Z" fill={f('brown')} />
                              <rect x="43" y="25" width="3" height="2.8" rx="0.8" fill={f('cream')} />
                              <rect x="49" y="25" width="3" height="2.8" rx="0.8" fill={f('cream')} />
                              <rect x="43" y="39" width="3" height="2.8" rx="0.8" fill={f('cream')} />
                              <rect x="49" y="39" width="3" height="2.8" rx="0.8" fill={f('cream')} />
                              <rect x="21" y="9" width="10" height="6" rx="2" fill={f('slate')} />
                              <rect x="13" y="15" width="26" height="39" rx="5" fill={f('gold')} />
                              <rect x="13" y="15" width="26" height="8" rx="3" fill={f('charcoal')} />
                              <rect x="13" y="47" width="26" height="7" rx="3" fill={f('charcoal')} />
                              <rect x="17" y="29" width="18" height="10" rx="2" fill={f('charcoal')} opacity="0.85" />
                              <rect x="20" y="32.5" width="12" height="3" rx="1.5" fill={f('yellow')} />
                              {gl(16, 24, 3, 20, 1.5)}
        </>
      )
    case 'battery':
      return (
        <>
        <rect x="25" y="9" width="14" height="5.5" rx="2.5" fill={f('slate')} />
                              <rect x="17" y="14" width="30" height="41" rx="6" fill={f('charcoal')} />
                              <rect x="21" y="20" width="22" height="9" rx="2.5" fill={f('mint')} />
                              <rect x="21" y="31.5" width="22" height="9" rx="2.5" fill={f('mint')} />
                              <rect x="21" y="43" width="22" height="8.5" rx="2.5" fill={f('mint')} />
                              {gl(20, 17, 3, 28, 1.5)}
        </>
      )
    case 'camera':
      return (
        <>
        {/* Vibrant Retro-Modern Camera with Coral Accent & Sapphire-Violet Multi-Coated Lens */}
              <path d="M22 17.5 L25 11.5 C25.6 10.5, 26.8 10, 28 10 L36 10 C37.2 10, 38.4 10.5, 39 11.5 L42 17.5 Z" fill={f('indigo')} />
              <rect x="9.5" y="16.5" width="45" height="35" rx="8" fill={f('charcoal')} />
              <rect x="9.5" y="16.5" width="45" height="10" rx="5" fill={f('indigo')} />
              <rect x="14" y="13" width="7.5" height="4.5" rx="2" fill={f('berry')} />
              <circle cx="47.5" cy="22" r="2.8" fill={f('gold')} />
              <circle cx="32" cy="34.5" r="13" fill={f('gold')} />
              <circle cx="32" cy="34.5" r="9.8" fill={r('indigo')} />
              <circle cx="32" cy="34.5" r="5.5" fill={r('sky')} />
              <circle cx="29" cy="31.5" r="2.4" fill="#ffffff" opacity="0.88" />
              {gl(14, 19, 11, 2.6, 1.3)}
        </>
      )
    case 'clapperboard':
      return (
        <>
        <rect x="11" y="24" width="42" height="30" rx="5.5" fill={f('charcoal')} />
                              <path d="M17 34 L47 34 M17 42 L39 42" stroke={f('slate')} strokeWidth="2.5" strokeLinecap="round" />
                              <g transform="rotate(-11 11 24)">
                                <rect x="11" y="13" width="42" height="11" rx="3.5" fill={f('cream')} />
                                <polygon points="18,13 24,13 20,24 14,24" fill={f('charcoal')} />
                                <polygon points="30,13 36,13 32,24 26,24" fill={f('charcoal')} />
                                <polygon points="42,13 48,13 44,24 38,24" fill={f('charcoal')} />
                              </g>
                              {gl(15, 27, 14, 2.5, 1.2)}
        </>
      )
    case 'director-star':
      return (
        <>
        <circle cx="32" cy="32" r="22" fill={r('charcoal')} />
                              <circle cx="32" cy="32" r="18.5" fill="none" stroke={f('gold')} strokeWidth="2.4" />
                              <circle cx="32" cy="18" r="3.6" fill={r('slate')} />
                              <circle cx="32" cy="46" r="3.6" fill={r('slate')} />
                              <circle cx="18" cy="32" r="3.6" fill={r('slate')} />
                              <circle cx="46" cy="32" r="3.6" fill={r('slate')} />
                              <path d="M32 23.5 L34.4 28.8 L40 29.4 L35.8 33.2 L37 38.8 L32 36 L27 38.8 L28.2 33.2 L24 29.4 L29.6 28.8 Z" fill={f('gold')} />
                              {gl(19, 17, 9, 3, 1.5, -35)}
        </>
      )
    case 'spice-jar':
      return (
        <>
        <rect x="22" y="10" width="20" height="7" rx="3" fill={f('brown')} />
                              <rect x="18" y="16" width="28" height="39" rx="8" fill={f('frost')} />
                              <path d="M20 26 L44 26 L44 48 C44 51.3, 41.3 53.5, 38 53.5 L26 53.5 C22.7 53.5, 20 51.3, 20 48 Z" fill={f('orange')} />
                              <rect x="22" y="32" width="20" height="12" rx="3" fill={f('cream')} />
                              <circle cx="32" cy="38" r="3.2" fill={f('crimson')} />
                              {gl(21, 21, 3, 24, 1.5)}
        </>
      )
    case 'masala-bowl':
      return (
        <>
        <path d="M24 18 C22 14, 27 12, 25 8" stroke={f('orange')} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.7" />
                              <path d="M33 17 C31 13, 36 11, 34 7" stroke={f('orange')} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.7" />
                              <path d="M41 19 C39 15, 44 13, 42 9" stroke={f('orange')} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.7" />
                              <ellipse cx="32" cy="30" rx="21" ry="6.5" fill={r('orange')} />
                              <circle cx="24" cy="29.5" r="2.8" fill={r('cream')} />
                              <circle cx="34" cy="31" r="2.5" fill={r('mint')} />
                              <circle cx="41" cy="29" r="2.4" fill={r('yellow')} />
                              <path d="M11 30 L53 30 C52 45, 44 54, 32 54 C20 54, 12 45, 11 30 Z" fill={f('bronze')} />
                              <path d="M15 38 Q32 43 49 38" stroke={f('gold')} strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.75" />
                              {gl(17, 36, 5, 10, 2.5, -24)}
        </>
      )
    case 'mithai':
      return (
        <>
        <rect x="11" y="21" width="42" height="32" rx="6" fill={f('crimson')} />
                              <rect x="15" y="25" width="34" height="24" rx="4" fill={f('cream')} />
                              <polygon points="24,28 31,35 24,42 17,35" fill={f('gold')} />
                              <polygon points="40,28 47,35 40,42 33,35" fill={f('orange')} />
                              <circle cx="24" cy="35" r="2.2" fill={f('mint')} />
                              <circle cx="40" cy="35" r="2.2" fill={f('rose')} />
                              <rect x="11" y="16" width="42" height="6.5" rx="3" fill={f('gold')} />
                              {gl(16, 17.5, 14, 2.5, 1.2)}
        </>
      )
    case 'chef-knife':
      return (
        <>
        <g transform="rotate(-42 32 32)">
                                <path d="M27 8 C35 8, 41 16, 41 34 L27 34 Z" fill={f('slate')} />
                                <path d="M35 12 C38 17, 39.5 24, 39.5 34 L37 34 C37 24, 36 17, 35 12 Z" fill="#ffffff" opacity="0.55" />
                                <rect x="26" y="34" width="9" height="21" rx="4" fill={f('espresso')} />
                                <circle cx="30.5" cy="40" r="1.7" fill={f('gold')} />
                                <circle cx="30.5" cy="48" r="1.7" fill={f('gold')} />
                              </g>
        </>
      )
    case 'platter':
      return (
        <>
        <circle cx="32" cy="18" r="4.5" fill={f('gold')} />
                              <path d="M12 43 C12 27, 21 20, 32 20 C43 20, 52 27, 52 43 Z" fill={f('slate')} />
                              <rect x="7" y="43" width="50" height="6.5" rx="3.2" fill={f('gold')} />
                              <rect x="16" y="49.5" width="32" height="3.5" rx="1.7" fill={d('gold')} />
                              {gl(19, 26, 8, 11, 4, -26)}
        </>
      )
    case 'chef-hat':
      return (
        <>
        <path d="M17 34 C10 34, 9 22, 18 20 C19 11, 30 9, 32 13 C34 9, 45 11, 46 20 C55 22, 54 34, 47 34 Z" fill={f('cream')} />
                              <rect x="17" y="34" width="30" height="19" rx="4" fill={h('cream')} />
                              <rect x="17" y="44" width="30" height="5" fill={f('coral')} />
                              <path d="M25 34 L25 43 M32 34 L32 43 M39 34 L39 43" stroke={d('cream')} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                              {gl(20, 17, 8, 4, 2, -16)}
        </>
      )
    case 'map-pin':
      return (
        <>
        <path d="M32 9 C20 9, 13 17, 13 28 C13 40, 26 51, 32 55 C38 51, 51 40, 51 28 C51 17, 44 9, 32 9 Z" fill={f('coral')} />
                              <circle cx="32" cy="27" r="8.5" fill={r('cream')} />
                              <circle cx="32" cy="27" r="4" fill={r('coral')} />
                              {gl(19, 17, 4.5, 10, 2.2, -24)}
        </>
      )
    case 'ticket':
      return (
        <>
        <g transform="rotate(-12 32 32)">
                                <path d="M10 19 L54 19 L54 27 C50.5 27, 50.5 37, 54 37 L54 45 L10 45 L10 37 C13.5 37, 13.5 27, 10 27 Z" fill={f('gold')} />
                                <line x1="39" y1="22" x2="39" y2="42" stroke={d('gold')} strokeWidth="2.2" strokeDasharray="3 3" />
                                <rect x="16" y="25" width="17" height="4" rx="2" fill={f('cream')} />
                                <rect x="16" y="33" width="12" height="3.5" rx="1.7" fill={d('brown')} opacity="0.45" />
                                <circle cx="46" cy="32" r="3.5" fill={f('coral')} />
                                {gl(15, 21, 14, 2.4, 1.2)}
                              </g>
        </>
      )
    case 'compass':
      return (
        <>
        <circle cx="32" cy="33" r="21" fill={r('gold')} />
                              <circle cx="32" cy="33" r="16.5" fill={r('cream')} />
                              <polygon points="32,19 37,33 32,33 27,33" fill={f('crimson')} />
                              <polygon points="32,47 37,33 32,33 27,33" fill={f('indigo')} />
                              <circle cx="32" cy="33" r="3.2" fill={r('gold')} />
                              <rect x="28" y="8" width="8" height="5" rx="2.5" fill={f('gold')} />
                              {gl(19, 20, 7, 3, 1.5, -35)}
        </>
      )
    case 'tent':
      return (
        <>
        <path d="M32 13 L54 51 C55 52.8, 53.8 54, 51.8 54 L12.2 54 C10.2 54, 9 52.8, 10 51 Z" fill={f('mint')} />
                              <path d="M32 13 L54 51 L32 54 Z" fill={d('mint')} opacity="0.35" />
                              <path d="M32 30 L42 54 L22 54 Z" fill={f('charcoal')} />
                              <path d="M32 30 L37 54 L32 54 Z" fill={f('gold')} opacity="0.55" />
                              <path d="M27 10 L35 17 M37 10 L29 17" stroke={f('brown')} strokeWidth="2.8" strokeLinecap="round" />
                              {gl(21, 27, 4, 14, 2, 26)}
        </>
      )
    case 'airplane':
      return (
        <>
        <g transform="rotate(-35 32 32)">
                                <path d="M28 24 L9 32 L11 37 L28 34 Z" fill={f('sky')} />
                                <path d="M36 24 L55 32 L53 37 L36 34 Z" fill={f('sky')} />
                                <path d="M29 44 L21 51 L23 54 L31 50 Z" fill={f('indigo')} />
                                <path d="M35 44 L43 51 L41 54 L33 50 Z" fill={f('indigo')} />
                                <path d="M32 9 C36 9, 38 15, 38 24 L36 49 C36 52, 34 54, 32 54 C30 54, 28 52, 28 49 L26 24 C26 15, 28 9, 32 9 Z" fill={f('cream')} />
                                <path d="M28.5 18 C30 16, 34 16, 35.5 18 L35 21 L29 21 Z" fill={f('indigo')} />
                                {gl(29, 23, 2.5, 16, 1.2)}
                              </g>
        </>
      )
    case 'globe':
      return (
        <>
        <circle cx="32" cy="32" r="22" fill={r('sky')} />
                              <path d="M18 22 C23 19, 28 21, 29 26 C30 30, 25 34, 27 40 C28 44, 24 48, 20 46 C15 43, 13 36, 14 29 Z" fill={f('mint')} />
                              <path d="M37 16 C43 17, 48 22, 49 29 C45 31, 41 29, 39 33 C37 36, 42 40, 46 39 C44 45, 39 49, 34 49 C33 43, 35 37, 34 31 C33 25, 34 19, 37 16 Z" fill={f('mint')} />
                              {gl(18, 17, 9, 4, 2, -32)}
        </>
      )
    case 'usb-plug':
      return (
        <>
        <rect x="25" y="10" width="14" height="13" rx="2.5" fill={f('slate')} />
                              <rect x="28" y="14" width="3" height="4" rx="1" fill={f('charcoal')} />
                              <rect x="33" y="14" width="3" height="4" rx="1" fill={f('charcoal')} />
                              <rect x="21" y="22" width="22" height="19" rx="5.5" fill={f('indigo')} />
                              <rect x="27" y="40" width="10" height="7" rx="2.5" fill={f('charcoal')} />
                              <path d="M32 47 L32 55" stroke={f('charcoal')} strokeWidth="4.5" strokeLinecap="round" />
                              <circle cx="32" cy="31.5" r="3" fill={f('sky')} />
                              {gl(24, 25, 3.2, 11, 1.6)}
        </>
      )
    case 'keycap':
      return (
        <>
        <rect x="11" y="13" width="42" height="40" rx="9" fill={f('indigo')} />
                              <rect x="16" y="16" width="32" height="29" rx="6.5" fill={f('lavender')} />
                              <path d="M27 26 L32 31 L37 26 M32 23 L32 37" stroke={f('cream')} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                              {gl(19, 19, 13, 3, 1.5)}
        </>
      )
    case 'smartwatch':
      return (
        <>
        <rect x="23" y="7" width="18" height="12" rx="4" fill={f('coral')} />
                              <rect x="23" y="45" width="18" height="12" rx="4" fill={f('coral')} />
                              <rect x="16" y="16" width="32" height="32" rx="9" fill={f('charcoal')} />
                              <rect x="48" y="25" width="3.5" height="9" rx="1.7" fill={f('slate')} />
                              <circle cx="32" cy="32" r="10.5" fill="none" stroke={f('mint')} strokeWidth="3" strokeDasharray="48 18" strokeLinecap="round" />
                              <circle cx="32" cy="32" r="6" fill="none" stroke={f('sky')} strokeWidth="2.8" strokeDasharray="28 12" strokeLinecap="round" />
                              {gl(20, 19, 10, 2.5, 1.2)}
        </>
      )
    case 'laptop':
      return (
        <>
        {/* Vibrant Creator Laptop with Glowing Indigo-Sky Display & Coral/Mint Code Bars */}
              <rect x="11.5" y="13" width="41" height="29" rx="5" fill={f('indigo')} />
              <rect x="15" y="16.5" width="34" height="22" rx="2.5" fill={f('sky')} />
              <path d="M20.5 23.5 L25.5 27 L20.5 30.5" stroke={f('yellow')} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <line x1="28.5" y1="24.5" x2="40" y2="24.5" stroke={f('cream')} strokeWidth="2.5" strokeLinecap="round" />
              <line x1="28.5" y1="30.5" x2="36.5" y2="30.5" stroke={f('mint')} strokeWidth="2.5" strokeLinecap="round" />
              <path d="M5.5 42 L58.5 42 L55.5 49.5 C55 50.8, 53.6 51.5, 52 51.5 L12 51.5 C10.4 51.5, 9 50.8, 8.5 49.5 Z" fill={f('slate')} />
              <rect x="26" y="42" width="12" height="2.8" rx="1.4" fill={f('gold')} />
              {gl(16.5, 18.5, 13, 2.5, 1.2)}
        </>
      )
    case 'gpu':
      return (
        <>
        <rect x="8" y="18" width="48" height="28" rx="6" fill={f('charcoal')} />
                              <rect x="13" y="46" width="22" height="4.5" rx="1.5" fill={f('gold')} />
                              <circle cx="23" cy="32" r="9.5" fill={f('slate')} />
                              <circle cx="23" cy="32" r="4" fill={f('mint')} />
                              <circle cx="43" cy="32" r="9.5" fill={f('slate')} />
                              <circle cx="43" cy="32" r="4" fill={f('sky')} />
                              <rect x="12" y="20.5" width="40" height="2" rx="1" fill={f('lavender')} />
                              {gl(12, 19, 14, 2, 1)}
        </>
      )
    case 'chip':
      return (
        <>
        <path d="M22 10 L22 16 M32 10 L32 16 M42 10 L42 16 M22 48 L22 54 M32 48 L32 54 M42 48 L42 54 M10 22 L16 22 M10 32 L16 32 M10 42 L16 42 M48 22 L54 22 M48 32 L54 32 M48 42 L54 42" stroke={f('gold')} strokeWidth="3.2" strokeLinecap="round" />
                              <rect x="15" y="15" width="34" height="34" rx="7" fill={f('charcoal')} />
                              <rect x="22" y="22" width="20" height="20" rx="4" fill={f('indigo')} />
                              <circle cx="32" cy="32" r="4.5" fill={f('sky')} />
                              {gl(19, 18, 12, 2.5, 1.2)}
        </>
      )
    case 'laugh-badge':
      return (
        <>
        <circle cx="32" cy="32" r="22" fill={r('yellow')} />
                              <path d="M20 26 C22 23, 25 23, 27 26" stroke={f('espresso')} strokeWidth="2.8" strokeLinecap="round" fill="none" />
                              <path d="M37 26 C39 23, 42 23, 44 26" stroke={f('espresso')} strokeWidth="2.8" strokeLinecap="round" fill="none" />
                              <path d="M20 34 L44 34 C44 42, 39 47, 32 47 C25 47, 20 42, 20 34 Z" fill={f('espresso')} />
                              <path d="M22.5 34.5 L41.5 34.5 L40.5 38 L23.5 38 Z" fill={f('cream')} />
                              <ellipse cx="16" cy="33" rx="3.2" ry="4.5" transform="rotate(-24 16 33)" fill={r('sky')} />
                              <ellipse cx="48" cy="33" rx="3.2" ry="4.5" transform="rotate(24 48 33)" fill={r('sky')} />
                              {gl(19, 16, 9, 3.5, 1.8, -32)}
        </>
      )
    case 'popcorn':
      return (
        <>
        <circle cx="22" cy="21" r="6.5" fill={r('cream')} />
                              <circle cx="32" cy="17" r="7" fill={r('yellow')} />
                              <circle cx="42" cy="21" r="6.5" fill={r('cream')} />
                              <circle cx="27" cy="25" r="6" fill={r('yellow')} />
                              <circle cx="37" cy="25" r="6" fill={r('cream')} />
                              <path d="M16 26 L48 26 L44 53 C43.6 55, 42 56, 40 56 L24 56 C22 56, 20.4 55, 20 53 Z" fill={f('crimson')} />
                              <path d="M23 26 L25 56 L30 56 L29 26 Z" fill={f('cream')} />
                              <path d="M35 26 L34 56 L39 56 L41 26 Z" fill={f('cream')} />
                              {gl(19, 30, 3, 18, 1.5, -5)}
        </>
      )
    case 'stage-mic':
      return (
        <>
        <g transform="rotate(35 32 32)">
                                <rect x="28" y="31" width="8" height="24" rx="4" fill={f('charcoal')} />
                                <rect x="27" y="30" width="10" height="4.5" rx="2" fill={f('gold')} />
                                <circle cx="32" cy="20" r="11" fill={f('slate')} />
                                <rect x="21" y="18.5" width="22" height="3" rx="1.5" fill={f('charcoal')} opacity="0.6" />
                                {gl(26, 13, 4.5, 6, 2.2, -20)}
                              </g>
        </>
      )
    case 'comedy-mask':
      return (
        <>
        <path d="M14 14 C22 10, 42 10, 50 14 L50 31 C50 44, 42 53, 32 54 C22 53, 14 44, 14 31 Z" fill={f('gold')} />
                              <path d="M21 26 C23 23, 26 23, 28 26" stroke={f('espresso')} strokeWidth="2.8" strokeLinecap="round" fill="none" />
                              <path d="M36 26 C38 23, 41 23, 43 26" stroke={f('espresso')} strokeWidth="2.8" strokeLinecap="round" fill="none" />
                              <path d="M22 36 C25 43, 39 43, 42 36 Z" fill={f('espresso')} />
                              <circle cx="20" cy="33" r="2.6" fill={r('coral')} opacity="0.7" />
                              <circle cx="44" cy="33" r="2.6" fill={r('coral')} opacity="0.7" />
                              {gl(18, 17, 11, 3, 1.5, -12)}
        </>
      )
    case 'party-popper':
      return (
        <>
        <path d="M13 51 L24 23 L41 40 Z" fill={f('gold')} />
                              <path d="M18 41 L32 31 L36 35 L16 46 Z" fill={f('coral')} />
                              <ellipse cx="32.5" cy="31.5" rx="12" ry="4.5" transform="rotate(45 32.5 31.5)" fill={f('crimson')} />
                              <path d="M37 22 C41 16, 46 15, 51 17" stroke={f('sky')} strokeWidth="3.2" strokeLinecap="round" fill="none" />
                              <path d="M31 17 C31 11, 35 9, 40 9" stroke={f('mint')} strokeWidth="3.2" strokeLinecap="round" fill="none" />
                              <circle cx="51" cy="27" r="3" fill={f('lavender')} />
                              <circle cx="44" cy="11" r="2.6" fill={f('coral')} />
                              <circle cx="49" cy="36" r="2.5" fill={f('yellow')} />
                              {gl(21, 35, 3, 10, 1.5, 22)}
        </>
      )
    case 'spotlight':
      return (
        <>
        <polygon points="28,23 55,44 37,56 19,31" fill={f('yellow')} opacity="0.32" />
                              <g transform="rotate(-35 23 24)">
                                <rect x="13" y="13" width="20" height="18" rx="6" fill={f('charcoal')} />
                                <ellipse cx="23" cy="31" rx="10" ry="3.8" fill={f('gold')} />
                                <circle cx="23" cy="31" r="4" fill={f('yellow')} />
                                {gl(16, 16, 4, 9, 2)}
                              </g>
        </>
      )
    case 'sunglasses':
      return (
        <>
        {/* Vibrant Designer Shades with Gold Bridge & Sapphire-Violet Lenses */}
              <rect x="7" y="21.5" width="50" height="5.5" rx="2.7" fill={f('charcoal')} />
              <rect x="28" y="22.5" width="8" height="3.2" rx="1.6" fill={f('gold')} />
              <path d="M8.5 24 L29.5 24 L28 37 C27.2 42.5, 23 45.5, 18.5 45.5 C13.2 45.5, 9.5 41.8, 9 36 Z" fill={f('charcoal')} />
              <path d="M34.5 24 L55.5 24 L55 36 C54.5 41.8, 50.8 45.5, 45.5 45.5 C41 45.5, 36.8 42.5, 36 37 Z" fill={f('charcoal')} />
              <path d="M11.5 27 L26.5 27 L25.4 36 C24.8 39.8, 22.2 42.2, 18.5 42.2 C14.8 42.2, 12.2 39.8, 11.8 36 Z" fill={f('indigo')} />
              <path d="M37.5 27 L52.5 27 L52.2 36 C51.8 39.8, 49.2 42.2, 45.5 42.2 C41.8 42.2, 39.2 39.8, 38.6 36 Z" fill={f('indigo')} />
              <path d="M12 31 L22 27 L26 27 L12.5 36 Z" fill={f('sky')} opacity="0.55" />
              <path d="M38 31 L48 27 L52 27 L38.5 36 Z" fill={f('sky')} opacity="0.55" />
              {gl(14, 29, 4.5, 8, 2.2, -25)}
              {gl(40, 29, 4.5, 8, 2.2, -25)}
        </>
      )
    case 'wrist-watch':
      return (
        <>
        {/* Luxury Sculpted Gold & Cobalt Wristwatch with Warm Leather Straps */}
              {/* Leather straps top & bottom */}
              <rect x="23" y="6.5" width="18" height="13" rx="4" fill={f('brown')} />
              <rect x="23" y="44.5" width="18" height="13" rx="4" fill={f('brown')} />
              <rect x="25.5" y="9.5" width="13" height="2.4" rx="1.2" fill={d('brown')} opacity="0.6" />
              <rect x="25.5" y="52" width="13" height="2.4" rx="1.2" fill={d('brown')} opacity="0.6" />
              {/* Gold crown dial knob */}
              <rect x="48.5" y="29" width="4.5" height="6" rx="2" fill={f('gold')} />
              {/* Polished gold bezel case */}
              <circle cx="32" cy="32" r="18" fill={r('gold')} />
              {/* Deep royal indigo watch dial */}
              <circle cx="32" cy="32" r="14" fill={r('indigo')} />
              {/* Crisp gold hour markers */}
              <circle cx="32" cy="21" r="1.4" fill={f('yellow')} />
              <circle cx="43" cy="32" r="1.4" fill={f('yellow')} />
              <circle cx="32" cy="43" r="1.4" fill={f('yellow')} />
              <circle cx="21" cy="32" r="1.4" fill={f('yellow')} />
              {/* Watch hands */}
              <path d="M32 32 L32 24.5 M32 32 L38.5 35.5" stroke={f('cream')} strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="32" cy="32" r="2.4" fill={f('gold')} />
              {gl(21, 20, 8, 3.5, 1.8, -34)}
        </>
      )
    case 'sneaker':
      return (
        <>
        {/* Vibrant Collector Sneaker Drop (Berry-Coral + Crisp Ivory + Gold & Mint Accents) */}
              <path d="M10.5 35 C10.5 26.5, 16.5 19.5, 23 19.5 C26.2 19.5, 28.2 23.8, 32.2 25 C39.5 27, 49.5 29, 53.5 35 C55.5 38, 54.5 44.5, 49.5 44.5 L13.5 44.5 C11 44.5, 10.5 41.2, 10.5 35 Z" fill={f('berry')} />
              <path d="M40 31.5 C46 32.5, 51.5 34.5, 53.5 38 L52 44 L38 44 Z" fill={f('orange')} opacity="0.92" />
              <rect x="8.5" y="42.5" width="47" height="8.5" rx="4.2" fill={f('cream')} />
              <rect x="13" y="47.5" width="38" height="3.2" rx="1.6" fill={f('mint')} />
              <path d="M25.5 25.5 L31 28 M29 29 L34.5 31.5" stroke={f('gold')} strokeWidth="2.6" strokeLinecap="round" />
              <path d="M15.5 36.5 C24 38.5, 34 36.2, 43.5 32" stroke={f('cream')} strokeWidth="3.4" strokeLinecap="round" fill="none" />
              {gl(15.5, 25.5, 8.5, 3, 1.5, -24)}
        </>
      )
    case 'tailored-suit':
      return (
        <>
        {/* Sleek Tailored Blazer / Suit Jacket with Berry Tie & Gold Pocket Square */}
              {/* Crisp white dress shirt underneath */}
              <polygon points="24,11 40,11 32,33" fill={f('cream')} />
              {/* Vibrant berry-crimson silk tie */}
              <polygon points="29.5,14 34.5,14 33.5,20 35,28 32,33 29,28 30.5,20" fill={f('berry')} />
              <rect x="29.5" y="13" width="5" height="4.2" rx="1.5" fill={r('crimson')} />
              {/* Tailored jacket shoulders & sleeves */}
              <path d="M11 23 C11 16, 17 12.5, 24 11.5 L32 33 L40 11.5 C47 12.5, 53 16, 53 23 L55 51 C55.2 53.8, 53 56, 50.2 56 L13.8 56 C11 56, 8.8 53.8, 9 51 Z" fill={f('charcoal')} />
              {/* Structured sculpted lapels */}
              <polygon points="24,11.5 18.5,16 22.5,22 19.5,24 31,34" fill={f('slate')} opacity="0.55" />
              <polygon points="40,11.5 45.5,16 41.5,22 44.5,24 33,34" fill={f('slate')} opacity="0.55" />
              {/* Vibrant gold & berry pocket square */}
              <polygon points="38.5,33 45.5,33 44,28.5 40.5,30.2" fill={f('gold')} />
              <rect x="38" y="33" width="8.2" height="2.2" rx="1.1" fill={f('slate')} opacity="0.7" />
              {/* Gold blazer buttons */}
              <circle cx="32" cy="39.5" r="2.2" fill={f('gold')} />
              <circle cx="32" cy="47.5" r="2.2" fill={f('gold')} />
              {gl(14, 17, 5, 16, 2.5, 12)}
        </>
      )
    case 'shopping-bag':
      return (
        <>
        {/* Vibrant Boutique Gift Bag with Peeking Tissue Paper, Gold Handles & Heart Emblem */}
              {/* Festive peeking tissue paper */}
              <polygon points="18,22 25,12 34,22" fill={f('gold')} />
              <polygon points="30,22 41,11.5 47,22" fill={f('lavender')} />
              {/* Gold braided handles */}
              <path d="M23 23 L23 17.5 C23 12, 27 8.5, 32 8.5 C37 8.5, 41 12, 41 17.5 L41 23" stroke={f('gold')} strokeWidth="4.2" strokeLinecap="round" fill="none" />
              {/* Vibrant magenta-rose boutique bag */}
              <path d="M13.5 22 L50.5 22 L53.5 51 C54 54, 51.5 56.5, 48.2 56.5 L15.8 56.5 C12.5 56.5, 10 54, 10.5 51 Z" fill={f('berry')} />
              <circle cx="23" cy="27.5" r="2.3" fill={f('gold')} />
              <circle cx="41" cy="27.5" r="2.3" fill={f('gold')} />
              <path d="M32 34 C29.8 31, 24.5 32, 24.5 36.5 C24.5 41, 32 45.5, 32 45.5 C32 45.5, 39.5 41, 39.5 36.5 C39.5 32, 34.2 31, 32 34 Z" fill={f('gold')} />
              {gl(16, 26, 3.8, 22, 1.9, -4)}
        </>
      )
    case 'diamond-ring':
      return (
        <>
        {/* Sparkling Gold & Sapphire-Diamond Ring with Gift Glints */}
              <circle cx="32" cy="40" r="14.8" fill="none" stroke={f('gold')} strokeWidth="6" />
              <circle cx="32" cy="40" r="14.8" fill="none" stroke={h('yellow')} strokeWidth="1.6" opacity="0.55" />
              {/* Faceted crystal diamond crown */}
              <polygon points="22.5,11 41.5,11 47.5,19 32,30.5 16.5,19" fill={f('sky')} />
              <polygon points="24.5,11 39.5,11 37,19 27,19" fill={h('sky')} />
              <polygon points="16.5,19 27,19 32,30.5" fill={d('sky')} opacity="0.65" />
              <polygon points="37,19 47.5,19 32,30.5" fill={d('indigo')} opacity="0.72" />
              {/* Tiny sparkling gift stars */}
              <circle cx="13" cy="13" r="2" fill={f('yellow')} />
              <circle cx="51" cy="14" r="2.2" fill={f('yellow')} />
              {gl(25, 13, 7, 2.4, 1.2)}
        </>
      )
    case 'scent-strip':
      return (
        <>
        {/* Fan of Ivory Perfume Tester Blotter Strips Dipped in Amber & Berry with Ribbon */}
              {/* Left blotter strip (dipped in rose-berry essence) */}
              <g transform="rotate(-24 32 48)">
                <rect x="26" y="10" width="11.5" height="42" rx="3" fill={f('cream')} />
                <path d="M26 13 C26 11.3 27.3 10 29 10 L34.5 10 C36.2 10 37.5 11.3 37.5 13 L37.5 22 C33.5 23.8, 30 20.5, 26 22 Z" fill={f('berry')} />
              </g>
              {/* Right blotter strip (dipped in sapphire-lavender essence) */}
              <g transform="rotate(24 32 48)">
                <rect x="26.5" y="10" width="11.5" height="42" rx="3" fill={f('cream')} />
                <path d="M26.5 13 C26.5 11.3 27.8 10 29.5 10 L35 10 C36.7 10 38 11.3 38 13 L38 22 C34 23.8, 30.5 20.5, 26.5 22 Z" fill={f('lavender')} />
              </g>
              {/* Center hero blotter strip (dipped in luminous amber-gold essence) */}
              <rect x="26" y="8" width="12" height="47" rx="3.2" fill={h('cream')} />
              <path d="M26 11.2 C26 9.4 27.4 8 29.2 8 L34.8 8 C36.6 8 38 9.4 38 11.2 L38 22.5 C34 24.5, 30 21, 26 22.5 Z" fill={f('amber')} />
              {/* Gold embossed lines on center strip */}
              <rect x="29" y="28" width="6" height="2" rx="1" fill={f('gold')} opacity="0.7" />
              <rect x="29.8" y="32.5" width="4.4" height="1.6" rx="0.8" fill={d('cream')} />
              {/* Festive berry gift bow tying the fan together */}
              <path d="M29.5 44 C23 39, 18.5 42.5, 21.5 46.5 C23.5 49, 27.5 47.2, 29.5 45.5 Z" fill={r('berry')} />
              <path d="M34.5 44 C41 39, 45.5 42.5, 42.5 46.5 C40.5 49, 36.5 47.2, 34.5 45.5 Z" fill={r('berry')} />
              <rect x="24.5" y="42.2" width="15" height="5.4" rx="2.7" fill={f('berry')} />
              <circle cx="32" cy="44.8" r="3.4" fill={r('crimson')} />
              {gl(28, 10, 3, 10, 1.5)}
        </>
      )
    case 'decant-vial':
      return (
        <>
        {/* Sleek 2ml Crystal Perfume Decant Sample Atomizer Vial */}
              {/* Metallic spray nozzle + collar */}
              <rect x="27.5" y="7" width="9" height="8" rx="2.4" fill={f('slate')} />
              <circle cx="33.2" cy="10.8" r="1.4" fill={f('charcoal')} />
              <rect x="24.5" y="14.5" width="15" height="5.5" rx="2.2" fill={f('gold')} />
              {/* Crystal glass cylinder vial */}
              <rect x="22" y="19.5" width="20" height="37.5" rx="6" fill={f('frost')} />
              {/* Glowing rich amber-gold perfume liquid inside */}
              <path d="M24 27.5 L40 27.5 L40 51 C40 53.5 38.2 55 35.8 55 L28.2 55 C25.8 55 24 53.5 24 51 Z" fill={f('amber')} />
              <ellipse cx="32" cy="27.5" rx="8" ry="2" fill={h('gold')} />
              {/* Tiny dip tube visible through glass */}
              <line x1="32" y1="20" x2="32" y2="53.5" stroke="#ffffff" strokeWidth="1.4" opacity="0.55" />
              {/* Minimalist white boutique sample label */}
              <rect x="24" y="34" width="16" height="12" rx="2.2" fill={f('cream')} />
              <rect x="27" y="37.5" width="10" height="2" rx="1" fill={f('charcoal')} />
              <rect x="28.5" y="41.5" width="7" height="1.8" rx="0.9" fill={f('berry')} />
              {/* Floating fine golden mist droplets */}
              <circle cx="45" cy="10.5" r="1.8" fill={f('gold')} />
              <circle cx="50" cy="8.2" r="2.2" fill={f('amber')} />
              <circle cx="49.5" cy="14" r="1.5" fill={f('rose')} />
              {gl(24.5, 22, 3, 28, 1.5)}
        </>
      )
    case 'travel-spray':
      return (
        <>
        {/* Sculpted Luxury Matte-Violet Travel Atomizer with Gold Collar & Sparkling Mist */}
              {/* Gold actuator nozzle */}
              <rect x="25.5" y="9" width="13" height="8" rx="3" fill={f('gold')} />
              <circle cx="35.2" cy="12.8" r="1.5" fill={f('espresso')} />
              {/* Brushed gold neck ring */}
              <rect x="21.5" y="16.5" width="21" height="5.5" rx="2.5" fill={f('gold')} />
              {/* Vibrant amethyst-lavender travel case body */}
              <rect x="19" y="21.5" width="26" height="35" rx="8.5" fill={f('lavender')} />
              {/* Recessed gold viewing window showing amber fragrance level */}
              <rect x="28.5" y="27.5" width="7" height="20" rx="3.5" fill={d('lavender')} />
              <rect x="29.7" y="32" width="4.6" height="14.2" rx="2.3" fill={f('amber')} />
              {/* Gold base trim */}
              <path d="M21.5 52 L42.5 52 C41 55, 37.5 56.5, 32 56.5 C26.5 56.5, 23 55, 21.5 52 Z" fill={f('gold')} />
              {/* Sparkling mist spray cloud */}
              <circle cx="45" cy="12" r="2" fill={f('sky')} />
              <circle cx="51" cy="9" r="2.5" fill={f('rose')} />
              <circle cx="51.5" cy="15.5" r="1.9" fill={f('gold')} />
              <circle cx="46.5" cy="17.2" r="1.4" fill={f('lavender')} />
              {gl(22, 24.5, 3.5, 24, 1.8)}
        </>
      )
    case 'perfume':
      return (
        <>
        {/* Signature Luxury Sculpted EDP Perfume Flacon (Glowing Amber Juice + Gold Collar + Berry Accent) */}
              {/* Faceted obsidian-indigo cap with gold top gleam */}
              <rect x="24" y="7.5" width="16" height="10.5" rx="3.5" fill={f('charcoal')} />
              <rect x="26.5" y="9.2" width="11" height="2.4" rx="1.2" fill={f('gold')} opacity="0.85" />
              {/* Brushed gold atomizer collar & neck */}
              <rect x="26.8" y="17.5" width="10.4" height="5" rx="1.8" fill={f('gold')} />
              {/* Thick crystal-glass sculpted flacon body */}
              <rect x="13" y="22" width="38" height="35" rx="9" fill={f('frost')} />
              {/* Luminous golden-amber EDP juice inside thick glass walls */}
              <rect x="16.5" y="25.5" width="31" height="27" rx="6" fill={r('amber')} />
              <ellipse cx="32" cy="26.2" rx="13.5" ry="2.2" fill={h('gold')} opacity="0.7" />
              {/* Crisp luxury cream-ivory label framed in gold */}
              <rect x="21" y="31" width="22" height="16" rx="3.2" fill={f('cream')} />
              <rect x="22.4" y="32.4" width="19.2" height="13.2" rx="2.2" fill="none" stroke={f('gold')} strokeWidth="1.2" />
              <rect x="26" y="36.2" width="12" height="2.4" rx="1.2" fill={f('charcoal')} />
              <rect x="28" y="40.6" width="8" height="2" rx="1" fill={f('berry')} />
              {/* Thick glass bottom refraction */}
              <path d="M18 53.5 L46 53.5 C44.5 55.8, 41.5 56.8, 32 56.8 C22.5 56.8, 19.5 55.8, 18 53.5 Z" fill={h('frost')} opacity="0.8" />
              {gl(17, 25, 4, 24, 2)}
        </>
      )
    case 'attar-bottle':
      return (
        <>
        {/* Ornate Royal Indian Attar / Pure Oud Crystal Flacon (Emerald + Gold Filigree + Ruby Jewel) */}
              {/* Faceted diamond-cut golden stopper */}
              <polygon points="32,6 39,13.5 35.5,20 28.5,20 25,13.5" fill={r('gold')} />
              <polygon points="32,6 35.5,13.5 32,19 28.5,13.5" fill={h('yellow')} opacity="0.55" />
              {/* Ornate gold neck & curved shoulder collar */}
              <rect x="26" y="19.5" width="12" height="5.5" rx="2.5" fill={f('gold')} />
              <path d="M21 27 C23 23.5, 41 23.5, 43 27 L41 30 L23 30 Z" fill={f('gold')} />
              {/* Jewel-emerald faceted teardrop crystal vessel */}
              <path d="M23 28.5 L41 28.5 C49.5 33, 52 44.5, 46.5 52 C43.5 56, 38.5 57.5, 32 57.5 C25.5 57.5, 20.5 56, 17.5 52 C12 44.5, 14.5 33, 23 28.5 Z" fill={r('emerald')} />
              {/* Sculpted gold base pedestal */}
              <path d="M20.5 53.5 L43.5 53.5 L41.5 57.5 L22.5 57.5 Z" fill={f('gold')} />
              {/* Ornate gold medallion + ruby gem centerpiece */}
              <circle cx="32" cy="42.5" r="8.2" fill={f('gold')} />
              <circle cx="32" cy="42.5" r="5.2" fill={r('berry')} />
              <circle cx="30.5" cy="41" r="1.6" fill="#ffffff" opacity="0.55" />
              {gl(19, 33, 4.5, 12, 2.2, -18)}
        </>
      )
    case 'discovery-set':
      return (
        <>
        {/* Open Luxury Niche Perfume Discovery Coffret Gift Box with 3 Jewel Mini Flacons */}
              {/* Open presentation lid standing behind */}
              <path d="M11 11.5 C11 9.5 12.6 8 14.6 8 L49.4 8 C51.4 8 53 9.5 53 11.5 L53 31 L11 31 Z" fill={f('indigo')} />
              <rect x="14.5" y="11.5" width="35" height="17" rx="3" fill={d('indigo')} />
              {/* Gold foil emblem inside lid */}
              <path d="M32 14.2 L33.6 17.5 L37.2 18 L34.6 20.4 L35.3 24 L32 22.2 L28.7 24 L29.4 20.4 L26.8 18 L30.4 17.5 Z" fill={f('gold')} />
              {/* Lower plush velvet tray & festive box base */}
              <rect x="8.5" y="29" width="47" height="27.5" rx="6" fill={f('berry')} />
              <rect x="12" y="31.5" width="40" height="15.5" rx="3.5" fill={f('charcoal')} />
              {/* 3 Jewel-Toned Miniature Flacons nestled inside */}
              {/* Mini 1: Amber Gold */}
              <rect x="17.5" y="24.5" width="4.5" height="3.5" rx="1.2" fill={f('gold')} />
              <rect x="15.2" y="28" width="9" height="16.5" rx="2.6" fill={f('amber')} />
              <rect x="17" y="33" width="5.4" height="6" rx="1" fill={f('cream')} />
              {/* Mini 2: Rose Magenta */}
              <rect x="29.8" y="22.5" width="4.5" height="3.5" rx="1.2" fill={f('gold')} />
              <rect x="27.5" y="26" width="9" height="18.5" rx="2.6" fill={f('magenta')} />
              <rect x="29.3" y="32" width="5.4" height="6.5" rx="1" fill={f('cream')} />
              {/* Mini 3: Sapphire Sky */}
              <rect x="42" y="24.5" width="4.5" height="3.5" rx="1.2" fill={f('gold')} />
              <rect x="39.8" y="28" width="9" height="16.5" rx="2.6" fill={f('sky')} />
              <rect x="41.6" y="33" width="5.4" height="6" rx="1" fill={f('cream')} />
              {/* Front box gold clasp ribbon */}
              <rect x="8.5" y="48" width="47" height="3.2" fill={f('gold')} />
              <rect x="27.5" y="46.5" width="9" height="6.2" rx="2.2" fill={r('gold')} />
              {gl(12, 50.5, 12, 2.5, 1.2)}
        </>
      )
    case 'rupee-coin':
      return (
        <>
        {/* Sculpted Matte-Gold Rupee Coin */}
                      <circle cx="32" cy="32" r="23.5" fill={r('gold')} />
                      <circle cx="32" cy="32" r="18.2" fill={d('gold')} opacity="0.35" />
                      <circle cx="32" cy="32" r="18.2" fill="none" stroke={h('gold')} strokeWidth="1.4" opacity="0.65" />
                      <path d="M23.5 21.5 L40.5 21.5 M23.5 28.2 L39.5 28.2 M26.5 21.5 C33 21.5, 35.2 24.8, 35.2 28.2 C35.2 32.5, 32 35.2, 24.5 35.2 L36.5 46" stroke={f('cream')} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      {gl(17.5, 16, 8.5, 3.5, 1.8, -32)}
        </>
      )
    case 'piggy-bank':
      return (
        <>
        {/* Cute Sculpted Rose-Clay Piggy Bank with Gold Coin */}
                      <circle cx="32" cy="11.5" r="5.4" fill={r('gold')} />
                      <rect x="19.5" y="45" width="7.5" height="10" rx="3.4" fill={d('rose')} />
                      <rect x="37" y="45" width="7.5" height="10" rx="3.4" fill={d('rose')} />
                      <ellipse cx="31.5" cy="35.5" rx="19.5" ry="15.5" fill={r('rose')} />
                      <ellipse cx="50.5" cy="35.5" rx="5.8" ry="6.8" fill={r('coral')} />
                      <circle cx="51.5" cy="33.8" r="1.2" fill={d('rose')} />
                      <circle cx="51.5" cy="37.4" r="1.2" fill={d('rose')} />
                      <path d="M21 22 L18 14.5 L28 19 Z" fill={f('rose')} />
                      <rect x="26.5" y="23" width="10.5" height="3" rx="1.5" fill={f('charcoal')} />
                      <circle cx="42" cy="30" r="2.3" fill={f('charcoal')} />
                      {gl(18.5, 26.5, 8.5, 3.4, 1.7, -18)}
        </>
      )
    case 'savings-jar':
      return (
        <>
        <rect x="21" y="10" width="22" height="7" rx="3" fill={f('gold')} />
                              <rect x="16" y="17" width="32" height="37" rx="9" fill={f('frost')} />
                              <circle cx="26" cy="45" r="6" fill={r('gold')} />
                              <circle cx="37" cy="46" r="6" fill={r('orange')} />
                              <circle cx="31" cy="38" r="6" fill={r('yellow')} />
                              <circle cx="38" cy="35" r="5.5" fill={r('gold')} />
                              <circle cx="25" cy="34" r="5" fill={r('gold')} />
                              {gl(19, 21, 3.5, 24, 1.8)}
        </>
      )
    case 'candlestick':
      return (
        <>
        <rect x="10" y="11" width="44" height="42" rx="7" fill={f('charcoal')} />
                              <line x1="20" y1="26" x2="20" y2="46" stroke={f('mint')} strokeWidth="2.4" strokeLinecap="round" />
                              <rect x="16.5" y="31" width="7" height="11" rx="2" fill={f('mint')} />
                              <line x1="32" y1="22" x2="32" y2="42" stroke={f('coral')} strokeWidth="2.4" strokeLinecap="round" />
                              <rect x="28.5" y="26" width="7" height="10" rx="2" fill={f('coral')} />
                              <line x1="44" y1="16" x2="44" y2="38" stroke={f('mint')} strokeWidth="2.4" strokeLinecap="round" />
                              <rect x="40.5" y="20" width="7" height="13" rx="2" fill={f('mint')} />
                              {gl(14, 14, 14, 2.5, 1.2)}
        </>
      )
    case 'market-bull':
      return (
        <>
        <path d="M16 25 C8 20, 9 11, 18 11 C15 15, 16 19, 22 21" stroke={f('cream')} strokeWidth="5.2" strokeLinecap="round" fill="none" />
                              <path d="M48 25 C56 20, 55 11, 46 11 C49 15, 48 19, 42 21" stroke={f('cream')} strokeWidth="5.2" strokeLinecap="round" fill="none" />
                              <path d="M18 22 C18 17, 46 17, 46 22 L43 44 C42 50, 37 53, 32 53 C27 53, 22 50, 21 44 Z" fill={f('bronze')} />
                              <ellipse cx="32" cy="45" rx="11" ry="7.5" fill={r('gold')} />
                              <circle cx="24" cy="31" r="2.6" fill={r('charcoal')} />
                              <circle cx="40" cy="31" r="2.6" fill={r('charcoal')} />
                              <circle cx="28" cy="44" r="2" fill={r('espresso')} />
                              <circle cx="36" cy="44" r="2" fill={r('espresso')} />
                              <path d="M27 49 C27 55, 37 55, 37 49" stroke={f('yellow')} strokeWidth="2.8" strokeLinecap="round" fill="none" />
                              {gl(23, 21, 12, 3, 1.5)}
        </>
      )
    case 'vault':
      return (
        <>
        {/* Rich Royal Indigo & Gold Treasure Vault */}
              <rect x="10.5" y="10.5" width="43" height="43" rx="8.5" fill={f('indigo')} />
              <rect x="15.5" y="15.5" width="33" height="33" rx="5.5" fill={f('charcoal')} />
              <circle cx="32" cy="32" r="11.5" fill={r('gold')} />
              <circle cx="32" cy="32" r="5.5" fill={r('amber')} />
              <path d="M32 21.5 L32 42.5 M21.5 32 L42.5 32" stroke={f('cream')} strokeWidth="2.6" strokeLinecap="round" />
              <rect x="8.5" y="19.5" width="4.5" height="7.5" rx="1.8" fill={f('gold')} />
              <rect x="8.5" y="37" width="4.5" height="7.5" rx="1.8" fill={f('gold')} />
              {gl(15, 13, 16, 2.5, 1.2)}
        </>
      )
    case 'sticky-note':
      return (
        <>
        <path d="M12 12 L52 12 L52 40 L40 52 L12 52 Z" fill={f('yellow')} />
                              <path d="M40 52 L40 40 L52 40 Z" fill={f('gold')} />
                              <rect x="18" y="21" width="24" height="3.2" rx="1.6" fill={d('brown')} opacity="0.45" />
                              <rect x="18" y="29" width="28" height="3.2" rx="1.6" fill={d('brown')} opacity="0.45" />
                              <rect x="18" y="37" width="16" height="3.2" rx="1.6" fill={d('brown')} opacity="0.45" />
                              {gl(15, 15, 16, 2.5, 1.2)}
        </>
      )
    case 'highlighter':
      return (
        <>
        <g transform="rotate(40 32 32)">
                                <rect x="23" y="9" width="18" height="29" rx="5" fill={f('mint')} />
                                <rect x="24" y="36" width="16" height="7" rx="2" fill={f('charcoal')} />
                                <path d="M27 43 L37 43 L35 54 L29 51 Z" fill={f('yellow')} />
                                <rect x="28" y="15" width="8" height="14" rx="2.5" fill={f('cream')} opacity="0.55" />
                                {gl(25.5, 12, 2.8, 20, 1.4)}
                              </g>
        </>
      )
    case 'reading-lamp':
      return (
        <>
        <polygon points="24,33 53,51 22,51" fill={f('yellow')} opacity="0.3" />
                              <path d="M20 51 L20 45 L14 29 L29 19" stroke={f('charcoal')} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                              <path d="M25 14 L46 25 C43 32, 34 35, 26 32 L21 26 Z" fill={f('gold')} />
                              <ellipse cx="36" cy="30" rx="9" ry="4" transform="rotate(26 36 30)" fill={f('yellow')} />
                              <rect x="11" y="49" width="24" height="6" rx="3" fill={f('charcoal')} />
                              {gl(26, 18, 9, 2.8, 1.4, 24)}
        </>
      )
    case 'book-stack':
      return (
        <>
        <rect x="11" y="39" width="42" height="13" rx="4" fill={f('indigo')} />
                              <rect x="17" y="42" width="33" height="7" rx="2" fill={f('cream')} />
                              <rect x="14" y="25" width="38" height="13" rx="4" fill={f('coral')} />
                              <rect x="19" y="28" width="30" height="7" rx="2" fill={f('cream')} />
                              <rect x="10" y="11" width="40" height="13" rx="4" fill={f('mint')} />
                              <rect x="15" y="14" width="32" height="7" rx="2" fill={f('cream')} />
                              {gl(14, 12.5, 14, 2, 1)}
        </>
      )
    case 'hourglass':
      return (
        <>
        <rect x="16" y="9" width="32" height="6" rx="3" fill={f('brown')} />
                              <rect x="16" y="49" width="32" height="6" rx="3" fill={f('brown')} />
                              <path d="M20 15 L44 15 C44 26, 35 30, 35 32 C35 34, 44 38, 44 49 L20 49 C20 38, 29 34, 29 32 C29 30, 20 26, 20 15 Z" fill={f('frost')} />
                              <path d="M24 21 L40 21 C39 26, 34 29, 32 30 C30 29, 25 26, 24 21 Z" fill={f('gold')} />
                              <path d="M23 48 C25 42, 30 39, 32 39 C34 39, 39 42, 41 48 Z" fill={f('gold')} />
                              <line x1="32" y1="30" x2="32" y2="41" stroke={f('gold')} strokeWidth="2" strokeLinecap="round" />
                              {gl(22, 18, 2.5, 8, 1.2)}
        </>
      )
    case 'owl-badge':
      return (
        <>
        <ellipse cx="32" cy="35" rx="18" ry="19" fill={r('brown')} />
                              <polygon points="18,22 15,11 26,18" fill={f('brown')} />
                              <polygon points="46,22 49,11 38,18" fill={f('brown')} />
                              <ellipse cx="32" cy="43" rx="11" ry="9" fill={r('cream')} />
                              <circle cx="24.5" cy="28" r="6.8" fill={r('cream')} />
                              <circle cx="39.5" cy="28" r="6.8" fill={r('cream')} />
                              <circle cx="24.5" cy="28" r="3.4" fill={r('charcoal')} />
                              <circle cx="39.5" cy="28" r="3.4" fill={r('charcoal')} />
                              <circle cx="23.5" cy="26.8" r="1.2" fill="#ffffff" />
                              <circle cx="38.5" cy="26.8" r="1.2" fill="#ffffff" />
                              <polygon points="32,31 35.5,36 28.5,36" fill={f('gold')} />
                              {gl(21, 18, 8, 2.8, 1.4, -14)}
        </>
      )
    case 'heart':
      return (
        <>
        {/* Plush Matte-Satin Ruby-Rose Clay Heart */}
                      <path d="M32 55.5 C32 55.5, 8.5 40.5, 8.5 23.5 C8.5 14.8, 15.5 9, 23 9 C27.6 9, 30.8 11.4, 32 14.6 C33.2 11.4, 36.4 9, 41 9 C48.5 9, 55.5 14.8, 55.5 23.5 C55.5 40.5, 32 55.5, 32 55.5 Z" fill={r('berry')} />
                      {is3d && <ellipse cx="21" cy="19.5" rx="6.5" ry="4.5" transform="rotate(-30 21 19.5)" fill="#ffbfd1" opacity="0.34" filter={`url(#${uid}-soft)`} />}
                      {is3d && <ellipse cx="44" cy="18.5" rx="4.2" ry="2.8" transform="rotate(28 44 18.5)" fill="#ffbfd1" opacity="0.22" filter={`url(#${uid}-soft)`} />}
        </>
      )
    case 'plant':
      return (
        <>
        {/* Terracotta Clay Pot with Lush Sprouting Leaves */}
                      <path d="M32 34 L32 21.5" stroke={f('mint')} strokeWidth="3.8" strokeLinecap="round" />
                      <path d="M32 26 C20.5 26, 14 19.5, 14 11 C22.5 11, 30 15.5, 32 26 Z" fill={r('mint')} />
                      <path d="M32 24 C43.5 24, 50 17.5, 50 9 C41.5 9, 34 13.5, 32 24 Z" fill={f('mint')} />
                      <path d="M17.5 35 L46.5 35 L42.5 54 C42 56, 40.2 57.5, 38 57.5 L26 57.5 C23.8 57.5, 22 56, 21.5 54 Z" fill={f('apricot')} />
                      <rect x="14.5" y="30.5" width="35" height="7" rx="3.4" fill={f('bronze')} />
                      {is3d && <path d="M17.8 37.5 L46.2 37.5 L45.6 40.2 L18.4 40.2 Z" fill="#6b2d14" opacity="0.2" />}
                      {gl(19, 40, 3.6, 12, 1.8, -5)}
        </>
      )
    case 'envelope':
      return (
        <>
        <rect x="9" y="16" width="46" height="33" rx="6" fill={f('cream')} />
                              <path d="M11 19 L32 35 L53 19" stroke={d('cream')} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                              <path d="M11 46 L25 32 M53 46 L39 32" stroke={d('cream')} strokeWidth="2.5" strokeLinecap="round" />
                              <circle cx="32" cy="34" r="6.5" fill={f('crimson')} />
                              <path d="M32 31.8 C31 30.3, 28.5 30.8, 28.5 32.8 C28.5 34.8, 32 37, 32 37 C32 37, 35.5 34.8, 35.5 32.8 C35.5 30.8, 33 30.3, 32 31.8 Z" fill={f('cream')} />
                              {gl(14, 19, 14, 2.5, 1.2)}
        </>
      )
    case 'magic-wand':
      return (
        <>
        <path d="M13 52 L36 29" stroke={f('indigo')} strokeWidth="6" strokeLinecap="round" />
                              <path d="M31 34 L36 29" stroke={f('cream')} strokeWidth="6" strokeLinecap="round" />
                              <path d="M40 10 L43.6 18.2 L52.5 19.2 L45.8 25.2 L47.6 34 L40 29.4 L32.4 34 L34.2 25.2 L27.5 19.2 L36.4 18.2 Z" fill={f('gold')} stroke={f('gold')} strokeWidth="2" strokeLinejoin="round" />
                              <circle cx="21" cy="18" r="2.6" fill={r('yellow')} />
                              <circle cx="51" cy="38" r="2.2" fill={r('sky')} />
                              {gl(36, 18, 4.5, 2.4, 1.2, -25)}
        </>
      )
      default:
        return null
    }
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden={ariaHidden}
      className={`inline-block shrink-0 select-none ${className}`.trim()}
    >
      {is3d && (
        <defs>
          <filter id={`${uid}-soft`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.15" />
          </filter>
          {usedLinear.map((key) => {
            const tone = PALETTE[key]
            return (
              <linearGradient
                key={`l-${key}`}
                id={`${uid}-l-${key}`}
                x1="14%"
                y1="10%"
                x2="88%"
                y2="92%"
              >
                <stop offset="0%" stopColor={tone.c1} />
                <stop offset="48%" stopColor={tone.c2} />
                <stop offset="86%" stopColor={tone.c3} />
                <stop offset="100%" stopColor={tone.c4} />
              </linearGradient>
            )
          })}
          {usedRadial.map((key) => {
            const tone = PALETTE[key]
            return (
              <radialGradient
                key={`r-${key}`}
                id={`${uid}-r-${key}`}
                cx="32%"
                cy="26%"
                r="74%"
                fx="28%"
                fy="22%"
              >
                <stop offset="0%" stopColor={tone.c1} />
                <stop offset="50%" stopColor={tone.c2} />
                <stop offset="86%" stopColor={tone.c3} />
                <stop offset="100%" stopColor={tone.c4} />
              </radialGradient>
            )
          })}
        </defs>
      )}
      {renderArtwork()}
    </svg>
  )
}
