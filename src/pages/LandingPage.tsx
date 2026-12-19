import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  Gift,
  Github,
  Globe,
  IndianRupee,
  Infinity as InfinityIcon,
  LayoutGrid,
  Link2,
  MessageSquare,
  Palette,
  Percent,
  PlayCircle,
  Share2,
  ShieldCheck,
  Smartphone,
  SlidersHorizontal,
  UserCircle2,
  Zap,
} from 'lucide-react'
import { QRCodeCanvas } from 'qrcode.react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { CustomAvatar } from '@/components/CustomAvatar'
import { GiftIcon } from '@/components/GiftIcon'
import {
  DEFAULT_AVATAR,
  STARTER_PACKS,
  THEMES,
  type AvatarConfig,
} from '@/lib/config'
import { useTheme } from '@/context/ThemeContext'

const HERO_MOCKUP_AVATAR: AvatarConfig = {
  ...DEFAULT_AVATAR,
  mode: 'avatar',
  gender: 'male',
  frameShape: 'circle',
  hairStyle: 'shortWavy',
  hairColor: 'black',
  glasses: 'sunglasses',
  clothingStyle: 'tshirt',
  clothingColor: 'charcoal',
  bgColor: 'bfdbfe',
}

const HERO_MOCKUP_TIERS = STARTER_PACKS[0].tiers
const HERO_SELECTED_IDX = 1
const HERO_SELECTED_TIER = HERO_MOCKUP_TIERS[HERO_SELECTED_IDX]
const HERO_MOCKUP_UPI_URI = `upi://pay?pa=yourname@upi&pn=Sahil%20Chandravanshi&am=${HERO_SELECTED_TIER.amount}&cu=INR&tn=${encodeURIComponent(
  `${HERO_SELECTED_TIER.name} for Sahil`
)}`

const TRUST_ITEMS = [
  { icon: Percent, label: 'No Platform Fees' },
  { icon: Zap, label: 'No KYC Required' },
  { icon: ShieldCheck, label: 'No Bank API Keys' },
  { icon: InfinityIcon, label: 'No Monthly Bills' },
]

const GIFT_IDEAS = [
  { icon: 'gift-box', name: 'Presents', tagline: 'Because you care', bg: 'rgba(252, 165, 165, 0.18)' },
  { icon: 'chai-cup', name: 'Chai', tagline: 'For the chai lover', bg: 'rgba(253, 186, 116, 0.18)' },
  { icon: 'diamond', name: 'Jewels', tagline: 'Keep growing!', bg: 'rgba(147, 197, 253, 0.20)' },
  { icon: 'dev-coffee', name: 'Dev Coffee', tagline: 'Fuel the code', bg: 'rgba(216, 180, 254, 0.18)' },
  { icon: 'heart', name: 'Much Love', tagline: 'Just because', bg: 'rgba(251, 113, 133, 0.18)' },
]

const FEATURES = [
  {
    icon: UserCircle2,
    title: 'Photo or Custom Avatar',
    desc: 'Upload a photo, paste a link, or build a custom avatar with hair, eyewear, and outfits.',
  },
  {
    icon: LayoutGrid,
    title: 'Gift Card or Creator Page',
    desc: 'Use a compact gift card page, or a 2-column Creator Page showcasing up to 20 projects.',
  },
  {
    icon: Link2,
    title: 'Socials & Personal Bio',
    desc: 'Add a short bio and link your GitHub, X, Instagram, YouTube, and website easily.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Custom Borders & 29 Themes',
    desc: 'Adjust card border roundness and pick from 29 themes to match your personal brand.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-Friendly Everywhere',
    desc: 'Responsive gift grids, clean mobile tabs, and one-tap UPI links built for any screen.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Login, Editable URL',
    desc: 'No database or sign-ups—your full page lives in the URL to edit anytime later.',
  },
]

// Non-touching vertical divider visibility for 2-col (sm) and 3-col (lg) rows
const FEATURE_VERTICAL_DIVIDER_CLASSES = [
  'hidden',
  'hidden sm:block',
  'hidden lg:block',
  'hidden sm:block lg:hidden',
  'hidden lg:block',
  'hidden sm:block',
]

const STEPS = [
  {
    step: '01',
    icon: LayoutGrid,
    title: 'Pick a starter pack',
    desc: 'Choose from 19 creator niches or customize your own.',
  },
  {
    step: '02',
    icon: Palette,
    title: 'Style with 29 themes',
    desc: 'Match your brand with beautiful themes.',
  },
  {
    step: '03',
    icon: Share2,
    title: 'Share or embed anywhere',
    desc: 'Copy your link, iframe or floating button.',
  },
]

const FAQS = [
  {
    q: 'Are there really no platform fees?',
    a: 'Yes. Supporters pay directly to your personal UPI ID via GPay, PhonePe, Paytm, or BHIM—no middleman ever touches the payment.',
  },
  {
    q: 'Do I need KYC, bank details, or API keys?',
    a: 'No. Because there is no payment gateway or backend database, you only enter your UPI ID and choose your gift tiers.',
  },
  {
    q: 'Can I switch between 3D and 2D gift illustrations?',
    a: 'Yes. Every one of our 118 custom gift icons across 19 creator niches—including Chai, Jewels, Dev, Food, Travel, Tech, Comedy, Lifestyle, Perfumes, Finance, and Books—is built in both 3D Clay and 2D Flat styles. Toggle between them anytime in the Gift Ladder header, and your chosen style carries over to shared pages, embeds, and downloaded QR cards.',
  },
  {
    q: 'Can I use my own photo or create a custom avatar?',
    a: 'Yes. Open Customize Avatar / Photo in the builder to choose an Initials Badge, upload a photo from your device (compressed right inside your shareable URL), paste a public image link, or build a custom avatar across Face, Hair, Eyes & Mouth, Accessories & Hats, and Outfit & BG—with separate hair, eyebrow, and beard/mustache colors plus circular or square frames.',
  },
  {
    q: 'What is the difference between the Compact Card and Creator Page?',
    a: 'The Compact Card shows only your streamlined UPI gift card for quick tipping links and embeds. The Creator Page adds a 2-column desktop layout (and Gift me / showcase tabs on mobile) featuring your larger avatar, bio, socials, and project showcase alongside your gift card. You can preview and copy both links separately from the builder.',
  },
  {
    q: 'How do projects work on the Creator Page, and how many can I add?',
    a: 'Switch to Creator Page mode in the builder to add up to 20 projects or links. Each item includes a title, an auto-expanding description (up to 100 words), an optional project link (opened from the card’s ↗ arrow), and an optional right-side photo URL. You can search, reorder items up or down, and pin up to 3 projects so they stay at the top.',
  },
  {
    q: 'How do I add my social links?',
    a: 'Under Social Proof Links (optional) in the builder, enter your link or profile path for GitHub, X (Twitter), Instagram, YouTube, or your website (for example, github.com/yourname or youtube.com/@yourchannel). https:// is added automatically if left out, and links appear as icon buttons on the gift card and labeled buttons on the Creator Page.',
  },
  {
    q: 'Can visitors switch themes or send a message with their gift?',
    a: 'Yes. Public pages include the top-right theme selector starting on the theme you chose, so visitors can switch across all 29 built-in themes. Supporters can also tap Add message (optional) to write a short note up to 60 counted characters (spaces and special characters are not counted).',
  },
  {
    q: 'Can I edit my page after sharing the link?',
    a: 'Yes. Your configuration is compressed directly into your shareable URL—paste it back into the Builder anytime to update and generate a new link.',
  },
  {
    q: 'Where can I embed the widget?',
    a: 'Anywhere that supports HTML or iframes, including personal portfolios, blogs, GitHub Pages, and Notion embeds. You can copy either an inline card or a floating corner button—both stay compact even if you also use the Creator Page.',
  },
]

export function LandingPage() {
  const { theme } = useTheme()
  const activeThemeObj = THEMES.find((t) => t.id === theme) ?? THEMES[0]

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-200 overflow-x-clip"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      <Navbar />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Full-Viewport Above-the-Fold Band: Hero + Trust Strip */}
        <div className="min-h-[calc(100svh-4rem)] flex flex-col justify-between py-6 sm:py-8 lg:py-10 gap-6 lg:gap-8">
          {/* Hero Section */}
          <section className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-5 flex flex-col items-center text-center lg:items-start lg:text-left">
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--secondary) 14%, var(--bg-card))',
                  color: 'var(--text-primary)',
                }}
              >
                <Zap className="w-3.5 h-3.5 shrink-0 fill-current" />
                <span>
                  0% Platform Fees{' '}
                  <span
                    className="font-semibold"
                    style={{
                      color: 'color-mix(in srgb, var(--secondary) 80%, var(--text-primary))',
                    }}
                  >
                    Forever
                  </span>
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[44px] xl:text-[56px] font-bold tracking-tight leading-[1.08]">
                Support. Get Gifts.
                <br />
                <span
                  style={{
                    color: 'color-mix(in srgb, var(--secondary) 80%, var(--text-primary))',
                  }}
                >
                  Grow Together.
                </span>
              </h1>

              <p
                className="text-base sm:text-lg max-w-md leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                A simple way for your audience to support you with meaningful gifts.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <Link
                  to="/builder"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-fg)',
                  }}
                >
                  Create Your Gift Page
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-sm font-medium transition-opacity hover:opacity-80"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <PlayCircle className="w-4 h-4 opacity-75" />
                  See How It Works
                </a>
              </div>
            </div>

            {/* Static Tilted Gift Card Mockup (bigger & matching real GiftCard layout) */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              {/* Soft ambient backdrop glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 sm:-inset-6 rounded-[48px] blur-2xl opacity-70 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 58% 45%, color-mix(in srgb, var(--secondary) 24%, transparent), transparent 72%)',
                }}
              />

              <div
                aria-label="Static preview of a Buy Me a Gift UPI card"
                className="relative w-full max-w-107.5 sm:max-w-112 rounded-[22px] p-4 sm:p-5 transform lg:rotate-2 pointer-events-none select-none"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.14)',
                }}
              >
                {/* Card Header: Avatar + Heading & Bio on right + Mini Social Icons */}
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <div
                      className="h-14 w-14 rounded-full overflow-hidden shrink-0 flex items-center justify-center"
                      style={{ border: '1px solid var(--border-color)' }}
                    >
                      <CustomAvatar avatar={HERO_MOCKUP_AVATAR} size={56} className="w-full h-full" />
                    </div>
                    <div className="min-w-0 flex-1 min-h-14 flex flex-col justify-center">
                      <div className="font-bold text-base sm:text-lg leading-snug tracking-tight truncate">
                        Buy Sahil a Gift
                      </div>
                      <p
                        className="text-[11px] leading-snug mt-0.5 line-clamp-2"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Building open-source tools &amp; sharing guides.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 pt-1">
                    <span
                      className="p-1.5 rounded-lg opacity-75"
                      style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-primary)' }}
                    >
                      <Github className="w-3.5 h-3.5" />
                    </span>
                    <span
                      className="p-1.5 rounded-lg opacity-75"
                      style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-primary)' }}
                    >
                      <Globe className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* 3x2 Gift Ladder Grid matching GiftCard.tsx */}
                <div className="grid grid-cols-3 gap-2 mb-2.5">
                  {HERO_MOCKUP_TIERS.map((tier, idx) => {
                    const isSelected = idx === HERO_SELECTED_IDX
                    return (
                      <div
                        key={tier.name}
                        className="flex flex-col justify-between p-2 text-left rounded-[11px]"
                        style={{
                          backgroundColor: isSelected ? 'var(--accent)' : 'var(--bg-muted)',
                          color: isSelected ? 'var(--accent-fg)' : 'var(--text-primary)',
                          border: `1.5px solid ${isSelected ? 'var(--accent)' : 'var(--border-color)'}`,
                        }}
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <GiftIcon id={tier.icon} style="3d" size={30} className="w-7 h-7 sm:w-8 sm:h-8" />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs sm:text-[13px] font-bold font-mono leading-tight truncate">
                              ₹{tier.amount}
                            </div>
                            <div
                              className="text-[9.5px] leading-tight line-clamp-1 mt-0.5"
                              style={{ opacity: isSelected ? 0.85 : 0.72 }}
                            >
                              {tier.tagline}
                            </div>
                          </div>
                        </div>
                        <div
                          className="mt-1.5 pt-1 text-[10px] font-semibold leading-tight truncate text-center"
                          style={{
                            borderTop: `1px solid ${
                              isSelected ? 'rgba(255,255,255,0.22)' : 'var(--border-color)'
                            }`,
                          }}
                        >
                          {tier.name}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Custom ₹ + Add message (optional) row */}
                <div className="grid grid-cols-2 gap-2 mb-2.5">
                  <div
                    className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] rounded-lg"
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <IndianRupee className="w-3 h-3 shrink-0 opacity-65" />
                    <span className="truncate">Custom ₹</span>
                  </div>
                  <div
                    className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] rounded-lg"
                    style={{
                      backgroundColor: 'var(--bg-input)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <MessageSquare className="w-3 h-3 shrink-0 opacity-65" />
                    <span className="truncate">Add message</span>
                  </div>
                </div>

                {/* Borderless QR Code Section */}
                <div className="flex flex-col items-center justify-center py-1.5 mb-2.5">
                  <div className="bg-white p-2 rounded-xl shadow-xs">
                    <QRCodeCanvas
                      value={HERO_MOCKUP_UPI_URI}
                      size={128}
                      fgColor={activeThemeObj.qrFg}
                      bgColor="#ffffff"
                      level="M"
                      includeMargin={false}
                    />
                  </div>
                  <div
                    className="mt-2.5 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-mono font-medium"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <span>yourname@upi</span>
                    <ArrowUpRight className="w-3 h-3 opacity-65" />
                  </div>
                  <p
                    className="text-[10px] mt-1.5 text-center font-medium"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Scan or tap UPI ID to pay via any UPI app •{' '}
                    <strong style={{ color: 'var(--text-primary)' }}>
                      ₹{HERO_SELECTED_TIER.amount}
                    </strong>
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <div
                    className="flex items-center justify-center gap-1.5 py-2 px-3 text-[11px] font-semibold rounded-lg"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-fg)',
                    }}
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download QR
                  </div>
                  <div
                    className="flex items-center justify-center gap-1.5 py-2 px-3 text-[11px] font-semibold rounded-lg"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy UPI ID
                  </div>
                </div>

                <div
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-3 text-[11px] font-semibold rounded-lg"
                  style={{
                    backgroundColor: 'var(--success-bg)',
                    color: 'var(--success-fg)',
                  }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  I&apos;ve sent the gift!
                </div>

                {/* Mini Card Footer */}
                <div
                  className="mt-3 pt-2.5 text-center text-[10px]"
                  style={{
                    borderTop: '1px solid var(--border-color)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  100% Free • 0% Platform Fee • Direct UPI
                </div>
              </div>
            </div>
          </section>

          {/* Trust / Zero-Friction Strip (Bottom Edge of First Screen) */}
          <section className="shrink-0">
            <div
              className="rounded-2xl px-4 py-4 grid grid-cols-2 lg:grid-cols-4 gap-y-3 lg:gap-y-0"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              {TRUST_ITEMS.map((item, idx) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="relative flex items-center justify-center gap-2.5 px-3 py-0.5"
                  >
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-5 w-px"
                        style={{ backgroundColor: 'var(--border-color)' }}
                      />
                    )}
                    <Icon className="w-4 h-4 shrink-0 opacity-85" />
                    <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </section>
        </div>

        {/* Gift Ideas Showcase Row */}
        <section id="gift-ideas" className="py-12 sm:py-16 scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3 relative text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
                Turn plain numbers into meaningful gifts—
              </h2>
              <p
                className="text-sm sm:text-base leading-relaxed max-w-md mx-auto lg:mx-0"
                style={{ color: 'var(--text-secondary)' }}
              >
                like Presents, Chai, YouTube-style Jewels, or Dev Coffee—with icons, names, and
                taglines.
              </p>
              <svg
                aria-hidden="true"
                viewBox="0 0 80 30"
                className="hidden lg:block w-20 h-7 ml-auto mr-2 mt-2 opacity-60"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 6 C26 24, 52 24, 72 10" />
                <path d="M62 8 L73 9 L69 19" />
              </svg>
            </div>

            <div className="lg:col-span-8">
              <div
                className="p-3.5 sm:p-5 rounded-3xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-3 gap-y-5 sm:gap-3"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {GIFT_IDEAS.map((gift, idx) => (
                  <div
                    key={gift.name}
                    className={`flex items-center p-1 sm:p-2 ${
                      idx === 4
                        ? 'col-span-2 flex-row justify-center gap-4 text-left sm:col-span-1 sm:flex-col sm:justify-start sm:gap-0 sm:text-center'
                        : 'flex-col text-center'
                    }`}
                  >
                    <div
                      className={`${
                        idx === 4
                          ? 'w-28 h-28 shrink-0 sm:w-20 sm:h-20 sm:mb-3'
                          : 'w-full max-w-28 aspect-square shrink-0 mb-2.5 sm:w-20 sm:h-20 sm:max-w-none sm:aspect-auto sm:mb-3'
                      } rounded-2xl flex items-center justify-center p-2`}
                      style={{ backgroundColor: gift.bg }}
                    >
                      <GiftIcon
                        id={gift.icon}
                        style="3d"
                        size={64}
                        className="w-18 h-18 sm:w-14 sm:h-14"
                      />
                    </div>
                    <div className={idx === 4 ? 'min-w-0 sm:w-full' : 'min-w-0 w-full'}>
                      <h3 className="text-base sm:text-sm font-bold leading-tight whitespace-nowrap">
                        {gift.name}
                      </h3>
                      <p
                        className="text-xs sm:text-[11px] mt-1 leading-snug whitespace-nowrap"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {gift.tagline}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="py-10 sm:py-14 scroll-mt-20"
          style={{ borderTop: '1px solid var(--border-color)' }}
        >
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Built for creators, styled your way.
            </h2>
            <p
              className="mt-2 text-xs sm:text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Everything you need for a clean, mobile-friendly UPI support page—without paying
              platform cuts or wrestling with a backend.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-0 sm:gap-y-10 lg:gap-y-12">
            {FEATURES.map((f, idx) => {
              const Icon = f.icon
              return (
                <div
                  key={f.title}
                  className={`relative px-2 ${
                    idx === 0
                      ? 'pt-2 pb-6'
                      : idx === FEATURES.length - 1
                        ? 'pt-6 pb-2'
                        : 'py-6'
                  } sm:py-2 sm:px-6 lg:px-8 text-center sm:text-left ${
                    idx < FEATURES.length - 1 ? 'border-b sm:border-b-0' : ''
                  }`}
                  style={{ borderColor: 'var(--border-color)' }}
                >
                  {/* Standalone vertical hairline between items in the same row */}
                  <span
                    aria-hidden="true"
                    className={`${FEATURE_VERTICAL_DIVIDER_CLASSES[idx]} absolute left-0 top-1.5 bottom-1.5 w-px pointer-events-none`}
                    style={{ backgroundColor: 'var(--border-color)' }}
                  />
                  <div className="flex items-center justify-center sm:justify-start gap-3 mb-2.5">
                    <div
                      className="h-9 w-9 shrink-0 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: 'color-mix(in srgb, var(--secondary) 14%, var(--bg-muted))',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-semibold text-sm sm:text-[15px] leading-snug">{f.title}</h3>
                  </div>
                  <p
                    className="text-xs sm:text-[13px] leading-relaxed max-w-xs mx-auto sm:max-w-none sm:mx-0"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {f.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Embed Widget Banner */}
        <section className="py-8 sm:py-10">
          <div
            className="rounded-3xl p-6 sm:p-10 flex flex-col lg:flex-row items-center gap-8 overflow-hidden"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--secondary) 8%, var(--bg-card))',
              border: '1px solid var(--border-color)',
            }}
          >
            {/* Clean Browser Window + Floating Button Illustration */}
            <div className="w-full lg:w-[38%] flex justify-center shrink-0">
              <div className="relative w-full max-w-75 pt-2 pb-4 px-2">
                <div
                  className="w-full rounded-2xl overflow-hidden transform -rotate-3"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.08)',
                  }}
                >
                  <div
                    className="h-7 px-3 flex items-center gap-1.5"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      borderBottom: '1px solid var(--border-color)',
                    }}
                  >
                    <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="p-4 space-y-2.5 opacity-60">
                    <div
                      className="h-3 w-1/2 rounded-full"
                      style={{ backgroundColor: 'var(--bg-muted)' }}
                    />
                    <div
                      className="h-2 w-full rounded-full"
                      style={{ backgroundColor: 'var(--bg-muted)' }}
                    />
                    <div
                      className="h-2 w-5/6 rounded-full"
                      style={{ backgroundColor: 'var(--bg-muted)' }}
                    />
                    <div className="grid grid-cols-3 gap-2 pt-2">
                      <div
                        className="h-10 rounded-lg"
                        style={{ backgroundColor: 'var(--bg-muted)' }}
                      />
                      <div
                        className="h-10 rounded-lg"
                        style={{ backgroundColor: 'var(--bg-muted)' }}
                      />
                      <div
                        className="h-10 rounded-lg"
                        style={{ backgroundColor: 'var(--bg-muted)' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Floating "Support Me" Button */}
                <div
                  className="absolute right-1 bottom-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white transform rotate-[-4deg]"
                  style={{
                    backgroundColor: '#18181b',
                    boxShadow: '0 14px 28px rgba(0, 0, 0, 0.28)',
                  }}
                >
                  <Gift className="w-4 h-4" />
                  <span>Support Me</span>
                </div>

                {/* Crisp Pointer Cursor SVG */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="w-7 h-7 absolute right-3 -bottom-1 drop-shadow-md"
                >
                  <path
                    d="M5 3l14 9-6.5 1.4L9.8 20 5 3z"
                    fill="#ffffff"
                    stroke="#18181b"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="flex-1 min-w-0 space-y-2 text-center lg:text-left">
              <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold tracking-tight leading-snug">
                Embed a sleek iframe card or a floating corner button
              </h2>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                on your blog, portfolio, Notion site, or GitHub Pages.
              </p>
            </div>

            <Link
              to="/builder"
              aria-label="Open builder to copy embed widget"
              title="Open builder to embed widget"
              className="h-11 w-11 rounded-full shrink-0 inline-flex items-center justify-center transition-transform hover:scale-105"
              style={{
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* How It Works & Themes */}
        <section id="how-it-works" className="py-12 sm:py-16 scroll-mt-20">
          <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Live in three quick steps.
            </h2>
            <p
              className="mt-2 text-xs sm:text-sm"
              style={{ color: 'var(--text-secondary)' }}
            >
              No KYC, no bank API keys, and no monthly bills. Just your UPI ID.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {STEPS.map((s, idx) => {
              const Icon = s.icon
              return (
                <div
                  key={s.step}
                  id={s.step === '02' ? 'themes' : undefined}
                  className="flex flex-col items-center text-center relative scroll-mt-28"
                >
                  {/* Desktop connector line */}
                  {idx < STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden md:block absolute top-14 left-[calc(50%+36px)] right-[calc(-50%+36px)] h-px"
                      style={{ backgroundColor: 'var(--border-color)' }}
                    />
                  )}

                  <span
                    className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full mb-2.5"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    {s.step}
                  </span>

                  <div
                    className="h-14 w-14 rounded-full flex items-center justify-center mb-4"
                    style={{
                      backgroundColor: 'color-mix(in srgb, var(--secondary) 14%, var(--bg-card))',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-bold text-sm sm:text-base mb-1.5">{s.title}</h3>
                  <p
                    className="text-xs sm:text-sm leading-relaxed max-w-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {s.desc}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Live Theme Selector Callout */}
          <div className="mt-8 sm:mt-10 flex justify-center">
            <p
              className="inline-flex flex-wrap items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-[13px] text-center"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--secondary) 10%, var(--bg-card))',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
              }}
            >
              <Palette
                className="w-3.5 h-3.5 shrink-0 opacity-85"
                style={{ color: 'var(--text-primary)' }}
              />
              <span>
                Want to preview them live? Try switching between all{' '}
                <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  29 themes
                </strong>{' '}
                using the theme selector in the top-right corner.
              </span>
            </p>
          </div>
        </section>

        {/* Compact FAQ Section */}
        <section
          id="faq"
          className="py-10 sm:py-12 scroll-mt-20 max-w-3xl mx-auto"
          style={{ borderTop: '1px solid var(--border-color)' }}
        >
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-center mb-6">
            Frequently asked questions
          </h2>
          <div>
            {FAQS.map((item, idx) => (
              <details
                key={item.q}
                className="group py-4"
                style={{
                  borderBottom: idx === FAQS.length - 1 ? 'none' : '1px solid var(--border-color)',
                }}
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-sm">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="w-4 h-4 shrink-0 opacity-60 transition-transform duration-150 group-open:rotate-180"
                  />
                </summary>
                <p
                  className="mt-2.5 text-xs sm:text-sm leading-relaxed pr-6"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Bottom Dark Monochrome CTA Banner */}
        <section className="py-8 sm:py-12">
          <div
            className="rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            style={{
              background:
                'radial-gradient(circle at 80% 20%, #272730 0%, #14151a 60%, #111216 100%)',
              color: '#f4f4f5',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.22)',
            }}
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                <Gift className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Ready to get started?
                </h2>
                <p className="mt-0.5 text-xs sm:text-sm text-zinc-400">
                  Turn your support into something more meaningful.
                </p>
              </div>
            </div>

            <Link
              to="/builder"
              className="self-center md:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white text-zinc-900 transition-opacity hover:opacity-90 shrink-0"
            >
              Create Your Gift Page
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
