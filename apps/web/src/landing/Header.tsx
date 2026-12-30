import { useState } from 'react'
import { NAV_LINKS } from './content'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a className="flex items-center gap-2" href="#">
          <img alt="AIVO" className="h-9 w-auto" src="/logo.svg" />
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] leading-5 font-semibold tracking-[0.02em] text-muted transition-colors duration-200 hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            className="hidden px-4 py-2 text-[14px] leading-5 font-semibold tracking-[0.02em] text-muted transition-colors duration-200 hover:text-white md:inline-flex"
            href="#cta"
          >
            Sign In
          </a>
          <a className="btn-primary primary-glow px-5 py-2.5" href="#cta">
            Get Started
          </a>
          <button
            aria-expanded={menuOpen}
            aria-label="Toggle Menu"
            className="inline-flex items-center justify-center rounded-lg p-2 text-white transition-colors hover:bg-surface-low md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="space-y-3 border-t border-white/10 bg-surface-low px-6 py-4 shadow-md md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-2 text-[14px] leading-5 font-semibold tracking-[0.02em] text-muted hover:text-primary"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-3 pt-2">
            <a
              className="flex-1 rounded-full border border-white/10 bg-background py-2.5 text-center text-[14px] leading-5 font-semibold tracking-[0.02em] text-white"
              href="#cta"
              onClick={() => setMenuOpen(false)}
            >
              Sign In
            </a>
            <a
              className="btn-primary flex-1 py-2.5"
              href="#cta"
              onClick={() => setMenuOpen(false)}
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
