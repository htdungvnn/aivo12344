import { useState } from 'react'
import { FAQ_ITEMS } from './content'

const PRIVACY_CARDS = [
  {
    icon: 'privacy_tip',
    title: 'User Control',
    description:
      'Review and manage your personal fitness and nutrition information at any time.',
  },
  {
    icon: 'videocam',
    title: 'Camera Privacy',
    description: 'Camera-based coaching is designed around on-device pose analysis.',
  },
  {
    icon: 'verified_user',
    title: 'Transparent AI',
    description:
      'Nutrition estimates can be reviewed and corrected before saving to your log.',
  },
] as const

export function Privacy() {
  return (
    <section className="bg-surface-lowest py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-2xl space-y-3 text-center">
          <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.015em] text-white lg:text-[40px] lg:leading-[48px]">
            Your Health Journey Is Personal.
          </h2>
          <p className="text-[18px] leading-[28px] text-muted">
            AIVO is designed to give you control over your fitness and nutrition information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRIVACY_CARDS.map((item) => (
            <article className="card ambient-shadow space-y-3 p-6" key={item.title}>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <span className="material-symbols-outlined text-[24px]">{item.icon}</span>
              </span>
              <h3 className="font-display text-[20px] leading-7 font-semibold text-white">
                {item.title}
              </h3>
              <p className="text-[14px] leading-5 text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className="bg-background py-20 lg:py-28" id="cta">
      <div className="mx-auto max-w-7xl px-6">
        <div className="ambient-shadow-lg space-y-6 rounded-xl bg-gradient-to-br from-primary to-[#cc5500] p-10 text-center text-white lg:p-16">
          <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.015em] text-white lg:text-[40px] lg:leading-[48px]">
            Ready to Build a Healthier Routine?
          </h2>
          <p className="mx-auto max-w-xl text-[18px] leading-[28px] text-white/90">
            Start your journey with personalized fitness and nutrition guidance.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
            <a className="btn-inverse w-full px-7 py-3.5 sm:w-auto" href="#">
              Get Started with AIVO
            </a>
            <a className="btn-outline-light w-full px-7 py-3.5 sm:w-auto" href="#how-it-works">
              Explore How It Works
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="bg-surface-lowest py-20 lg:py-28" id="faq">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-12 space-y-3 text-center">
          <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.015em] text-white lg:text-[40px] lg:leading-[48px]">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const expanded = openIndex === index
            return (
              <div className="card overflow-hidden" key={item.question}>
                <button
                  aria-expanded={expanded}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left text-[14px] leading-5 font-semibold tracking-[0.02em] text-white"
                  onClick={() => setOpenIndex(expanded ? null : index)}
                  type="button"
                >
                  <span>{item.question}</span>
                  <span
                    className={`material-symbols-outlined transition-transform duration-200 ${
                      expanded ? 'rotate-180 text-primary' : 'text-muted'
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {expanded && (
                  <p className="px-5 pb-5 text-[14px] leading-5 text-muted">{item.answer}</p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-surface-lowest">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-8 pb-10 md:grid-cols-4">
          <div className="space-y-3">
            <a className="block" href="#">
              <img alt="AIVO" className="h-9 w-auto" src="/logo.svg" />
            </a>
            <p className="text-[14px] leading-5 text-muted">
              Your AI-powered fitness and nutrition companion.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="text-[14px] leading-5 font-semibold tracking-[0.02em] text-white">
              Product
            </h4>
            <ul className="space-y-2 text-[14px] leading-5 text-muted">
              <li><a className="transition-colors hover:text-primary" href="#features">Features</a></li>
              <li><a className="transition-colors hover:text-primary" href="#ai-coach">AI Coach</a></li>
              <li><a className="transition-colors hover:text-primary" href="#nutrition">Nutrition</a></li>
              <li><a className="transition-colors hover:text-primary" href="#how-it-works">How It Works</a></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-[14px] leading-5 font-semibold tracking-[0.02em] text-white">
              Resources
            </h4>
            <ul className="space-y-2 text-[14px] leading-5 text-muted">
              <li><a className="transition-colors hover:text-primary" href="#faq">FAQ</a></li>
              <li><a className="transition-colors hover:text-primary" href="#cta">Support</a></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-[14px] leading-5 font-semibold tracking-[0.02em] text-white">
              Legal
            </h4>
            <ul className="space-y-2 text-[14px] leading-5 text-muted">
              <li><a className="transition-colors hover:text-primary" href="#">Privacy Policy</a></li>
              <li><a className="transition-colors hover:text-primary" href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center gap-4 border-t border-white/10 pt-6 sm:flex-row sm:justify-between">
          <p className="text-[14px] leading-5 text-muted">© 2025 AIVO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
