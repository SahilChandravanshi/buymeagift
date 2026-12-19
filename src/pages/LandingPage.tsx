import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  Infinity as InfinityIcon,
  LayoutGrid,
  Link2,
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
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { GiftIcon } from '@/components/GiftIcon'
import { BrandVisual } from '@/components/BrandVisual'

const TRUST_ITEMS = [
  { icon: Percent, label: 'No Platform Fees', sub: 'Keep 100% of every gift' },
  { icon: Zap, label: 'No KYC Required', sub: 'Go live in seconds' },
  { icon: ShieldCheck, label: 'No Bank API Keys', sub: 'Just your UPI ID' },
  { icon: InfinityIcon, label: 'No Monthly Bills', sub: 'Free forever' },
]

const GIFT_IDEAS = [
  { icon: 'gift-box', name: 'Presents', tagline: 'Because you care', bg: 'rgba(252, 165, 165, 0.22)' },
  { icon: 'chai-cup', name: 'Chai', tagline: 'For the chai lover', bg: 'rgba(253, 186, 116, 0.22)' },
  { icon: 'diamond', name: 'Jewels', tagline: 'Keep growing!', bg: 'rgba(147, 197, 253, 0.22)' },
  { icon: 'dev-coffee', name: 'Dev Coffee', tagline: 'Fuel the code', bg: 'rgba(216, 180, 254, 0.20)' },
  { icon: 'heart', name: 'Much Love', tagline: 'Just because', bg: 'rgba(251, 113, 133, 0.20)' },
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
    title: 'Custom Borders & 29 Widget Themes',
    desc: 'Adjust card border roundness and style embedded widgets with 29 themes to match your site.',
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
    desc: '19 creator niches or build your own.',
  },
  {
    step: '02',
    icon: Palette,
    title: 'Customize & style',
    desc: '3D/2D gifts & 29 widget themes.',
  },
  {
    step: '03',
    icon: Share2,
    title: 'Share or embed',
    desc: 'Link, iframe, or floating button.',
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
    q: 'Can visitors switch Light/Dark mode or send a message with their gift?',
    a: 'Yes. All public pages share the official Buy Me a Gift Light and Dark modes (switchable anytime in the top-right), while embedded iframe and floating widgets support all 29 customizable themes to match any host website. Supporters can also tap Add message (optional) to write a short note up to 60 counted characters (spaces and special characters are not counted).',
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

function SparkleRays({ className = 'w-5 h-6', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 32"
      className={`${className} shrink-0 ${flip ? '-scale-x-100' : ''}`.trim()}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
    >
      <path d="M5 10 L13 4" />
      <path d="M8 17 L21 15" />
      <path d="M6 24 L15 27" />
    </svg>
  )
}

export function LandingPage() {
  return (
    <div
      className="relative min-h-screen flex flex-col transition-colors duration-200 overflow-x-clip"
      style={{
        backgroundColor: 'var(--bg-page)',
        backgroundImage: 'var(--bg-page-glow)',
        color: 'var(--text-primary)',
      }}
    >
      {/* Subtle Organic Corner Framing Arcs (Editorial Light & Dark Depth) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        className="pointer-events-none select-none fixed top-0 left-0 w-52 sm:w-72 h-52 sm:h-72 z-0"
        fill="none"
      >
        <path
          d="M-20 -10 C 120 -10, 210 68, 210 175 C 210 245, 130 290, -20 270 Z"
          fill="var(--decor-blob)"
        />
        <path
          d="M-10 235 C 95 235, 185 162, 185 60"
          stroke="var(--decor-stroke)"
          strokeWidth="1.5"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        className="pointer-events-none select-none fixed bottom-0 right-0 w-52 sm:w-72 h-52 sm:h-72 z-0"
        fill="none"
      >
        <path
          d="M340 330 C 195 330, 110 250, 115 145 C 120 72, 200 30, 340 50 Z"
          fill="var(--decor-blob)"
        />
        <path
          d="M330 88 C 225 88, 138 164, 138 268"
          stroke="var(--decor-stroke)"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative z-10 flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Full-Viewport Above-the-Fold Band: Hero + Frosted Trust Strip (Desktop & Mobile) */}
          <div className="min-h-[calc(100svh-4rem)] flex flex-col justify-between py-4 sm:py-8 lg:py-10 gap-4 sm:gap-6 lg:gap-8">
            {/* Hero Section */}
            <section className="flex-1 flex flex-col justify-evenly lg:grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 lg:items-center py-2 lg:py-0">
              <div className="lg:col-span-6 space-y-3 sm:space-y-5 flex flex-col items-center text-center lg:items-start lg:text-left">
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-accent)',
                  }}
                >
                  <Zap
                    className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 fill-current"
                    style={{ color: 'var(--accent)' }}
                  />
                  <span>
                    0% Platform Fees{' '}
                    <span className="font-bold" style={{ color: 'var(--accent)' }}>
                      Forever
                    </span>
                  </span>
                </div>

                <h1 className="text-[31px] sm:text-5xl lg:text-[50px] xl:text-[58px] font-extrabold tracking-[-0.03em] leading-[1.06]">
                  Support. Get Gifts.
                  <br />
                  <span
                    className="relative inline-flex items-center gap-1.5 mt-0.5"
                    style={{ color: 'var(--accent)' }}
                  >
                    <span className="relative inline-block pb-1 sm:pb-1.5">
                      Grow Together.
                      {/* Hand-drawn warm coral curved underline */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 260 14"
                        preserveAspectRatio="none"
                        className="absolute left-0 right-0 -bottom-0.5 w-full h-2 sm:h-3 pointer-events-none"
                        fill="none"
                      >
                        <path
                          d="M3 10.5 C 76 3.5, 184 3.2, 257 9.5"
                          stroke="currentColor"
                          strokeWidth="3.6"
                          strokeLinecap="round"
                          opacity="0.72"
                        />
                      </svg>
                    </span>
                    <SparkleRays className="w-4 h-5 sm:w-6 sm:h-7 -mt-3 sm:-mt-4 opacity-90" />
                  </span>
                </h1>

                <p
                  className="text-[13.5px] sm:text-[17px] max-w-xs sm:max-w-md leading-snug sm:leading-relaxed font-normal"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  A simple way for your audience to support you with meaningful gifts.
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1 sm:pt-1.5">
                  <Link
                    to="/builder"
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold transition-all hover:opacity-95 hover:-translate-y-0.5"
                    style={{
                      background: 'var(--accent-gradient, var(--accent))',
                      color: 'var(--accent-fg)',
                      boxShadow: 'var(--shadow-accent)',
                    }}
                  >
                    Create Your Gift Page
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </Link>
                  <a
                    href="#how-it-works"
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-5 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold transition-all hover:-translate-y-0.5"
                    style={{
                      backgroundColor: 'var(--bg-card-glass, var(--bg-card))',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-color)',
                      boxShadow: 'var(--shadow-card)',
                    }}
                  >
                    <PlayCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" style={{ color: 'var(--accent)' }} />
                    See How It Works
                  </a>
                </div>
              </div>

              {/* Hero Gift Box Showcase (Compact on Mobile, Expansive on Desktop) */}
              <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
                {/* Warm sunlit studio backdrop aura */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 sm:inset-2 rounded-full blur-3xl pointer-events-none"
                  style={{ background: 'var(--hero-aura)' }}
                />

                {/* Soft studio floor contact glow grounding the gift box */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-1 sm:bottom-3 left-1/2 -translate-x-1/2 w-[72%] sm:w-[78%] h-7 sm:h-12 rounded-full blur-xl pointer-events-none"
                  style={{ background: 'var(--hero-pedestal)' }}
                />

                <div className="relative w-[78vw] max-w-76 sm:w-full sm:max-w-108 lg:max-w-132 mx-auto lg:mr-0 my-1 lg:my-0">
                  {/* Playful coral 3-ray sparkle accent near the bow */}
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block absolute top-5 right-6 lg:right-8 z-20 opacity-85"
                    style={{ color: 'var(--accent)' }}
                  >
                    <SparkleRays className="w-7 h-8" />
                  </span>

                  <BrandVisual
                    variant="hero"
                    className="max-h-[34svh] sm:max-h-none"
                    aria-label="Matte blush-cream gift box tied with a coral-orange satin ribbon and a handwritten You're awesome! note card"
                  />
                </div>
              </div>
            </section>

            {/* Trust / Zero-Friction Frosted Glass Strip (Compact 2x2 on Mobile, 1x4 on Desktop) */}
            <section className="shrink-0">
              <div
                className="rounded-2xl px-3 py-3 sm:px-6 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-x-2.5 gap-y-2.5 sm:gap-4 lg:gap-0 backdrop-blur-sm"
                style={{
                  backgroundColor: 'var(--bg-card-glass, var(--bg-card))',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {TRUST_ITEMS.map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.label}
                      className="relative flex items-center justify-start lg:justify-center gap-2 sm:gap-3 px-1 sm:px-2 lg:px-4 min-w-0"
                    >
                      {idx > 0 && (
                        <span
                          aria-hidden="true"
                          className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 h-8 w-px"
                          style={{ backgroundColor: 'var(--border-color)' }}
                        />
                      )}
                      <span
                        className="h-7 w-7 sm:h-10 sm:w-10 rounded-full flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                          border: '1px solid var(--border-accent)',
                        }}
                      >
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>
                      <div className="min-w-0 text-left">
                        <div className="text-[11.5px] sm:text-sm font-bold leading-tight truncate">
                          {item.label}
                        </div>
                        <div
                          className="text-[10px] sm:text-[11px] leading-tight mt-0.5 truncate"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {item.sub}
                        </div>
                      </div>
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
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                  Turn plain numbers into meaningful gifts—
                </h2>
                <p
                  className="text-sm sm:text-[15px] leading-relaxed max-w-md mx-auto lg:mx-0"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  like Presents, Chai, YouTube-style Jewels, or Dev Coffee—with icons, names, and
                  taglines.
                </p>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 80 30"
                  className="hidden lg:block w-20 h-7 ml-auto mr-2 mt-2 opacity-85"
                  style={{ color: 'var(--accent)' }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 6 C26 24, 52 24, 72 10" />
                  <path d="M62 8 L73 9 L69 19" />
                </svg>
              </div>

              <div className="lg:col-span-8">
                <div
                  className="p-4 sm:p-5 rounded-3xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-3 gap-y-5 sm:gap-3 backdrop-blur-sm"
                  style={{
                    backgroundColor: 'var(--bg-card-glass, var(--bg-card))',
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
                        } rounded-2xl flex items-center justify-center p-2 transition-transform hover:-translate-y-0.5`}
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
            className="py-12 sm:py-16 scroll-mt-20"
            style={{ borderTop: '1px solid var(--border-color)' }}
          >
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Built for creators, styled your way.
              </h2>
              <p
                className="mt-2.5 text-xs sm:text-sm leading-relaxed"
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
                        className="h-10 w-10 shrink-0 rounded-xl flex items-center justify-center"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                          border: '1px solid var(--border-accent)',
                        }}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <h3 className="font-bold text-sm sm:text-[15px] leading-snug">{f.title}</h3>
                    </div>
                    <p
                      className="text-xs sm:text-[13.5px] leading-relaxed max-w-xs mx-auto sm:max-w-none sm:mx-0"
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
                backgroundColor: 'var(--bg-tint-card, var(--bg-card))',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-card)',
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

                  {/* Floating "Buy me a gift" Button */}
                  <div
                    className="absolute right-0 bottom-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-[13px] font-semibold text-white whitespace-nowrap transform rotate-[-4deg]"
                    style={{
                      backgroundColor: '#18181b',
                      boxShadow: '0 14px 28px rgba(0, 0, 0, 0.28)',
                    }}
                  >
                    <BrandVisual variant="mark" size={20} />
                    <span>Buy me a gift</span>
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
                <h2 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold tracking-tight leading-snug">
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
                className="h-12 w-12 rounded-full shrink-0 inline-flex items-center justify-center transition-all hover:scale-105"
                style={{
                  background: 'var(--accent-gradient, var(--accent))',
                  color: 'var(--accent-fg)',
                  boxShadow: 'var(--shadow-accent)',
                }}
              >
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </section>

          {/* How It Works & Widget Themes (Reference-Style Tinted Step Cards + Arrows) */}
          <section id="how-it-works" className="py-12 sm:py-16 scroll-mt-20">
            <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
              <div className="inline-flex items-center justify-center gap-2.5">
                <span style={{ color: 'var(--accent)' }} className="opacity-85">
                  <SparkleRays className="w-4 h-5" flip />
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Live in three quick steps.
                </h2>
                <span style={{ color: 'var(--accent)' }} className="opacity-85">
                  <SparkleRays className="w-4 h-5" />
                </span>
              </div>
              <p
                className="mt-2.5 text-xs sm:text-sm"
                style={{ color: 'var(--text-secondary)' }}
              >
                No KYC, no bank API keys, and no monthly bills. Just your UPI ID.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-3 lg:gap-4">
              {STEPS.map((s, idx) => {
                const Icon = s.icon
                return (
                  <Fragment key={s.step}>
                    <div
                      id={s.step === '02' ? 'themes' : undefined}
                      className="w-full min-w-0 flex items-center gap-3.5 sm:gap-4 px-5 py-5 sm:px-6 sm:py-6 rounded-2xl transition-transform hover:-translate-y-0.5 scroll-mt-28"
                      style={{
                        backgroundColor: 'var(--bg-tint-card, var(--bg-card))',
                        border: '1px solid var(--border-color)',
                        boxShadow: 'var(--shadow-card)',
                      }}
                    >
                      {/* Large Step Number Circle at the Beginning */}
                      <div
                        className="h-13 w-13 sm:h-14 sm:w-14 rounded-full flex items-center justify-center shrink-0 font-mono text-lg sm:text-xl font-extrabold tracking-tight"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                          border: '1px solid var(--border-accent)',
                        }}
                      >
                        {s.step}
                      </div>

                      <div className="min-w-0 flex-1 text-left">
                        <div className="flex items-center gap-2 mb-1 min-w-0">
                          <span
                            className="h-6 w-6 rounded-md flex items-center justify-center shrink-0"
                            style={{
                              backgroundColor: 'var(--bg-card)',
                              color: 'var(--accent)',
                              border: '1px solid var(--border-accent)',
                            }}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                          <h3 className="font-bold text-sm sm:text-[15px] leading-snug whitespace-nowrap truncate">
                            {s.title}
                          </h3>
                        </div>
                        <p
                          className="text-xs sm:text-[13px] leading-snug whitespace-nowrap truncate"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {s.desc}
                        </p>
                      </div>
                    </div>

                    {idx < STEPS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden lg:flex items-center justify-center"
                      >
                        <ArrowRight
                          className="w-5 h-5 shrink-0 opacity-45"
                          style={{ color: 'var(--text-secondary)' }}
                        />
                      </div>
                    )}
                  </Fragment>
                )
              })}
            </div>

            {/* Widget Themes & Brand Mode Callout */}
            <div className="mt-8 sm:mt-10 flex justify-center">
              <p
                className="inline-flex flex-wrap items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-[13px] text-center"
                style={{
                  backgroundColor: 'var(--bg-card-glass, var(--bg-card))',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <Palette
                  className="w-3.5 h-3.5 shrink-0"
                  style={{ color: 'var(--accent)' }}
                />
                <span>
                  Embedding on your own site? Pick from{' '}
                  <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    29 widget themes
                  </strong>{' '}
                  inside the Builder to match any blog or portfolio—or toggle Light &amp; Dark mode above.
                </span>
              </p>
            </div>
          </section>

          {/* Compact FAQ Section */}
          <section
            id="faq"
            className="py-12 sm:py-14 scroll-mt-20 max-w-3xl mx-auto"
            style={{ borderTop: '1px solid var(--border-color)' }}
          >
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-center mb-6">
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
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-sm">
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

          {/* Bottom Deep Navy CTA Banner (Reference-Style with Vertical Divider + Glowing Coral CTA) */}
          <section className="py-8 sm:py-12">
            <div
              className="rounded-3xl p-6 sm:p-8 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6"
              style={{
                background: 'var(--cta-bg)',
                color: '#f4f4f5',
                border: '1px solid var(--cta-border)',
                boxShadow: '0 22px 54px rgba(15, 20, 36, 0.28)',
              }}
            >
              <div className="flex items-center gap-4 sm:gap-5 text-center md:text-left flex-col sm:flex-row">
                <div className="shrink-0 flex items-center justify-center -my-2">
                  <BrandVisual variant="celebrate" size={76} className="w-16 h-16 sm:w-18 sm:h-18" />
                </div>
                <span
                  aria-hidden="true"
                  className="hidden sm:block h-11 w-px shrink-0"
                  style={{ backgroundColor: 'rgba(255, 255, 255, 0.16)' }}
                />
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                    Ready to get started?
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-zinc-300/85">
                    Turn your support into something more meaningful.
                  </p>
                </div>
              </div>

              <Link
                to="/builder"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold transition-all hover:opacity-95 hover:-translate-y-0.5 shrink-0"
                style={{
                  background: 'var(--accent-gradient, var(--accent))',
                  color: '#ffffff',
                  boxShadow: 'var(--shadow-accent)',
                }}
              >
                Create Your Gift Page
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  )
}
