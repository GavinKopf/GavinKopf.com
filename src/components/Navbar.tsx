import { siteConfig } from '../data/siteConfig'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { href: '#about', label: 'About' },
  { href: '#focus', label: 'Focus' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
] as const

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink-900/80 bg-ink-950/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2 text-sm font-medium text-ink-100"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-ink-800 bg-ink-900 font-mono text-[11px] tracking-tight text-ink-200 transition group-hover:border-accent/60 group-hover:text-accent">
            {siteConfig.initials}
          </span>
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-400 transition hover:text-ink-100"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${siteConfig.email}`}
            className="hidden font-mono text-xs text-ink-400 transition hover:text-accent md:inline"
          >
            {siteConfig.email}
          </a>
          <ThemeToggle />
        </div>
      </div>
      <nav
        aria-label="Mobile"
        className="flex gap-5 overflow-x-auto border-t border-ink-900/80 px-5 py-2 text-sm text-ink-400 md:hidden"
      >
        {links.map((link) => (
          <a key={link.href} href={link.href} className="whitespace-nowrap hover:text-ink-100">
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
