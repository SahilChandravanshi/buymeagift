import { Link } from 'react-router-dom'
import { ArrowRight, Code2, IndianRupee, Palette, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { GiftCard } from '@/components/GiftCard'
import { DEFAULT_CONFIG } from '@/lib/config'
import { useTheme } from '@/context/ThemeContext'

export function LandingPage() {
  const { theme } = useTheme()

  const features = [
    {
      icon: IndianRupee,
      title: '0% Platform Fees Forever',
      desc: 'Supporters pay straight to your personal UPI ID via GPay, PhonePe, Paytm, or BHIM. Every rupee goes directly to your bank.',
    },
    {
      icon: Sparkles,
      title: 'Gift Ladders & 11 Niche Packs',
      desc: 'Turn plain numbers into meaningful gifts—like Presents, Chai, YouTube-style Jewels, or Dev Coffee—with icons, names, and taglines.',
    },
    {
      icon: Code2,
      title: 'Inline & Floating Widgets',
      desc: 'Embed a sleek iframe card or a floating corner button on your blog, portfolio, Notion site, or GitHub Pages in one click.',
    },
    {
      icon: ShieldCheck,
      title: 'Zero Login, Zero Data Tracking',
      desc: 'Your entire page is compressed into your shareable URL. Load it back into the builder anytime to edit—no database required.',
    },
  ]

  const steps = [
    {
      step: '01',
      title: 'Pick a starter pack',
      desc: 'Choose from 11 creator niches or customize your own 3 to 6 gift tiers with icons and taglines.',
    },
    {
      step: '02',
      title: 'Style with 29 themes',
      desc: 'Use the top-right theme menu to switch the entire aesthetic and match your brand.',
    },
    {
      step: '03',
      title: 'Share or embed anywhere',
      desc: 'Copy your link, inline iframe, or floating button snippet—and edit it anytime later.',
    },
  ]

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-200"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      <Navbar />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Full-Width Hero Section */}
        <section className="py-6 sm:py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium"
              style={{
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
              }}
            >
              <Palette className="w-3 h-3" />
              <span>100% Free • No Account Required • Direct UPI</span>
            </div>

            <h1 className="text-3xl sm:text-4xl xl:text-[44px] font-bold tracking-tight leading-[1.1]">
              Accept support via UPI with zero fees and zero friction.
            </h1>

            <p
              className="text-sm sm:text-base max-w-2xl leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              A minimal, free alternative to Buy Me a Coffee built for India. Create a custom UPI
              gift ladder with icons, themes, and embeddable widgets in 30 seconds—no sign-ups, no
              commissions, and no database lock-in.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                to="/builder"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-90"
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
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                }}
              >
                How it works
              </a>
            </div>

            <div
              className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" /> Works with GPay, PhonePe, Paytm &amp; BHIM
              </span>
              <span>•</span>
              <span>Try switching themes in the top-right menu ↗</span>
            </div>
          </div>

          {/* Interactive Live Demo Card */}
          <div className="lg:col-span-5 w-full max-w-[460px] mx-auto lg:ml-auto lg:mr-0">
            <div className="flex items-center justify-between mb-1.5 px-1">
              <span
                className="text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-secondary)' }}
              >
                Interactive Demo
              </span>
              <span className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                Try selecting a gift
              </span>
            </div>
            <GiftCard config={{ ...DEFAULT_CONFIG, theme }} compact fullWidth />
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-8 sm:py-10" style={{ borderTop: '1px solid var(--border-color)' }}>
          <div className="mb-6 max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Everything you need to receive gifts, nothing you don&apos;t.
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
              Designed for indie developers, writers, streamers, and creators who want a clean
              tipping experience without paying 5% platform cuts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {features.map((f) => {
              const Icon = f.icon
              return (
                <div
                  key={f.title}
                  className="p-4 sm:p-5 rounded-xl transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <div
                    className="h-8 w-8 rounded-lg flex items-center justify-center mb-3"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{f.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {f.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="py-8 sm:py-10"
          style={{ borderTop: '1px solid var(--border-color)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                Live in three quick steps.
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                No KYC, no bank API keys, and no monthly bills. Just your UPI ID.
              </p>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {steps.map((s) => (
                <div
                  key={s.step}
                  className="p-4 sm:p-5 rounded-xl"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <span
                    className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md inline-block mb-3"
                    style={{
                      backgroundColor: 'var(--bg-muted)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {s.step}
                  </span>
                  <h3 className="font-semibold text-sm mb-1">{s.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-8 sm:py-10">
          <div
            className="p-6 sm:p-8 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                Ready to build your UPI gift page?
              </h2>
              <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                Takes less than 30 seconds. Free for you and every supporter.
              </p>
            </div>
            <Link
              to="/builder"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-opacity hover:opacity-90 shrink-0"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-fg)',
              }}
            >
              Open Page Builder
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
