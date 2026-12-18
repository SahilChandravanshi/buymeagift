import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  Gift,
  Infinity as InfinityIcon,
  LayoutGrid,
  Palette,
  Percent,
  PlayCircle,
  Share2,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { CustomAvatar } from '@/components/CustomAvatar'
import { DEFAULT_AVATAR, type AvatarConfig } from '@/lib/config'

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

const HERO_MOCKUP_TIERS = [
  { icon: '🎁', name: 'Presents', amount: '₹101+', bg: 'rgba(251, 146, 160, 0.22)' },
  { icon: '☕', name: 'Chai', amount: '₹51+', bg: 'rgba(253, 186, 116, 0.22)' },
  { icon: '💎', name: 'Jewels', amount: '₹201+', bg: 'rgba(125, 211, 252, 0.24)' },
  { icon: '💻', name: 'Dev Coffee', amount: '₹301+', bg: 'rgba(196, 181, 253, 0.24)' },
  { icon: '❤️', name: 'Much Love', amount: '₹501+', bg: 'rgba(253, 164, 175, 0.22)' },
  { icon: '⭐', name: 'Super Support', amount: '₹1,001+', bg: 'rgba(253, 224, 71, 0.22)' },
]

const TRUST_ITEMS = [
  { icon: Percent, label: 'No Platform Fees' },
  { icon: Zap, label: 'No KYC Required' },
  { icon: ShieldCheck, label: 'No Bank API Keys' },
  { icon: InfinityIcon, label: 'No Monthly Bills' },
]

const GIFT_IDEAS = [
  { icon: '🎁', name: 'Presents', tagline: 'Because you care', bg: 'rgba(251, 146, 160, 0.22)' },
  { icon: '☕', name: 'Chai', tagline: 'For the chai lover', bg: 'rgba(253, 186, 116, 0.22)' },
  { icon: '💎', name: 'Jewels', tagline: 'Keep growing!', bg: 'rgba(125, 211, 252, 0.24)' },
  { icon: '💻', name: 'Dev Coffee', tagline: 'Fuel the code', bg: 'rgba(196, 181, 253, 0.24)' },
  { icon: '❤️', name: 'Much Love', tagline: 'Just because', bg: 'rgba(253, 164, 175, 0.22)' },
]

const STEPS = [
  {
    step: '01',
    icon: LayoutGrid,
    title: 'Pick a starter pack',
    desc: 'Choose from 11 creator niches or customize your own 3 to 6 gift tiers with icons and taglines.',
  },
  {
    step: '02',
    icon: Palette,
    title: 'Style with 29 themes',
    desc: 'Use the top-right theme menu to switch the entire aesthetic and match your brand.',
  },
  {
    step: '03',
    icon: Share2,
    title: 'Share or embed anywhere',
    desc: 'Copy your link, inline iframe, or floating button snippet—and edit it anytime later.',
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
    q: 'Can I edit my page after sharing the link?',
    a: 'Yes. Your configuration is compressed directly into your shareable URL—paste it back into the Builder anytime to update and generate a new link.',
  },
  {
    q: 'Where can I embed the widget?',
    a: 'Anywhere that supports HTML or iframes, including personal portfolios, blogs, GitHub Pages, and Notion embeds. You can copy either an inline card or a floating corner button.',
  },
]

export function LandingPage() {
  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-200 overflow-x-clip"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      <Navbar />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="text-4xl sm:text-5xl xl:text-[58px] font-bold tracking-tight leading-[1.08]">
              0% Platform
              <br />
              Fees{' '}
              <span className="relative inline-block">
                <span className="relative z-10">Forever</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-1 h-2.5 sm:h-3 rounded-full -z-0"
                  style={{
                    backgroundColor: 'color-mix(in srgb, var(--accent) 22%, transparent)',
                  }}
                />
              </span>
            </h1>

            <p
              className="text-base sm:text-lg max-w-xl leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Supporters pay straight to your personal UPI ID via GPay, PhonePe, Paytm, or BHIM.
              Every rupee goes directly to your bank.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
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

          {/* Static Tilted Creator Card Mockup (non-interactive) */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            {/* Soft ambient backdrop shape */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 sm:-inset-6 rounded-[48px] blur-2xl opacity-70 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 60% 40%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 72%)',
              }}
            />

            <div
              aria-label="Static preview of a creator UPI gift page"
              className="relative w-full max-w-[330px] sm:max-w-[350px] rounded-3xl p-5 sm:p-6 transform rotate-[3deg] pointer-events-none select-none"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.12)',
              }}
            >
              <div className="flex flex-col items-center text-center mb-4">
                <div
                  className="h-16 w-16 rounded-full overflow-hidden mb-3 shadow-xs"
                  style={{ border: '2px solid var(--border-color)' }}
                >
                  <CustomAvatar avatar={HERO_MOCKUP_AVATAR} size={64} />
                </div>
                <div className="font-bold text-base leading-tight">Sahil Chandravanshi</div>
                <div
                  className="text-xs mt-1 font-medium"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Building cool stuff ✨
                </div>
                <div
                  className="text-[11px] mt-1.5"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Support my work and help me grow!
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                {HERO_MOCKUP_TIERS.map((tier) => (
                  <div
                    key={tier.name}
                    className="rounded-xl p-2 flex flex-col items-center text-center"
                    style={{
                      backgroundColor: tier.bg,
                    }}
                  >
                    <span className="text-xl leading-none mb-1.5">{tier.icon}</span>
                    <span className="text-[10px] font-semibold leading-tight whitespace-nowrap">
                      {tier.name}
                    </span>
                    <span
                      className="text-[10px] mt-0.5 font-mono"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {tier.amount}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="w-full py-2.5 px-4 rounded-xl flex items-center justify-between text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <span className="inline-flex items-center gap-2">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-3.5 h-3.5 shrink-0"
                    fill="none"
                  >
                    <path d="M5 4l9 8-9 8V4z" fill="#0f9d58" />
                    <path d="M11 4l9 8-9 8V4z" fill="#f57c00" opacity="0.9" />
                  </svg>
                  Support via UPI
                </span>
                <ArrowRight className="w-3.5 h-3.5 opacity-55" />
              </div>
            </div>
          </div>
        </section>

        {/* Trust / Zero-Friction Strip */}
        <section id="features" className="pb-10 sm:pb-14 scroll-mt-24">
          <div
            className="rounded-2xl px-4 py-4 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0"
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
                  className="flex items-center justify-center gap-2.5 px-3 py-1"
                  style={
                    idx > 0
                      ? {
                          borderLeft: '1px solid transparent',
                        }
                      : undefined
                  }
                >
                  <span
                    className="hidden lg:block -ml-3 mr-auto h-5 w-px"
                    style={{
                      backgroundColor: idx > 0 ? 'var(--border-color)' : 'transparent',
                    }}
                  />
                  <div className="flex items-center gap-2.5 mr-auto lg:mx-auto">
                    <Icon className="w-4 h-4 shrink-0 opacity-85" />
                    <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Gift Ideas Showcase Row */}
        <section id="gift-ideas" className="py-8 sm:py-12 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3 relative">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
                Turn plain numbers into meaningful gifts—
              </h2>
              <p
                className="text-sm sm:text-base leading-relaxed"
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
                className="p-4 sm:p-5 rounded-3xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {GIFT_IDEAS.map((gift, idx) => (
                  <div
                    key={gift.name}
                    className={`flex flex-col items-center text-center p-2 ${
                      idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                    }`}
                  >
                    <div
                      className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl mb-3"
                      style={{ backgroundColor: gift.bg }}
                    >
                      {gift.icon}
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold leading-tight whitespace-nowrap">
                      {gift.name}
                    </h3>
                    <p
                      className="text-[11px] mt-1 leading-snug whitespace-nowrap"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {gift.tagline}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Embed Widget Banner */}
        <section className="py-8 sm:py-10">
          <div
            className="rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--accent) 8%, var(--bg-card))',
              border: '1px solid var(--border-color)',
            }}
          >
            {/* Clean Browser Window + Floating Button Illustration */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[320px] pt-2 pb-4 px-2">
                <div
                  className="w-full rounded-2xl overflow-hidden transform -rotate-[3deg]"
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
                  className="absolute right-1 bottom-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white transform -rotate-[4deg]"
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

            <div className="lg:col-span-7 space-y-3 text-center lg:text-left">
              <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold tracking-tight leading-snug">
                Embed a sleek iframe card or a floating corner button on your blog, portfolio,
                Notion site, or GitHub Pages in one click.
              </h2>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                Entirely customizable, lightweight, and free.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works & Themes */}
        <section id="how-it-works" className="py-12 sm:py-16 scroll-mt-24">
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
                      className="hidden md:block absolute top-11 left-[calc(50%+36px)] right-[calc(-50%+36px)] h-px"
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
                      backgroundColor: 'color-mix(in srgb, var(--accent) 12%, var(--bg-card))',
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
        </section>

        {/* Compact FAQ Section */}
        <section
          id="faq"
          className="py-10 sm:py-12 scroll-mt-24 max-w-3xl mx-auto"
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white text-zinc-900 transition-opacity hover:opacity-90 shrink-0"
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