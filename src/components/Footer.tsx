import { siteConfig } from '../data/siteConfig'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-ink-900 bg-ink-950">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-10 text-sm text-ink-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em]">
          © {year} {siteConfig.name}
        </p>
        <div className="flex flex-wrap gap-5 text-xs">
          <a className="transition hover:text-ink-200" href={siteConfig.social.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="transition hover:text-ink-200" href={siteConfig.social.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          {siteConfig.social.tfrrs ? (
            <a className="transition hover:text-ink-200" href={siteConfig.social.tfrrs} target="_blank" rel="noreferrer">
              TFRRS
            </a>
          ) : null}
          <a className="transition hover:text-ink-200" href={`mailto:${siteConfig.email}`}>
            Email
          </a>
          <a className="transition hover:text-ink-200" href={siteConfig.resumeHref}>
            Résumé
          </a>
        </div>
      </div>
    </footer>
  )
}
