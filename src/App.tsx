import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { ProjectCard } from './components/ProjectCard'
import { Timeline } from './components/Timeline'
import { siteConfig } from './data/siteConfig'
import {
  aboutBio,
  heroHeadline,
  heroIntro,
  pillars,
  projects,
  timeline,
} from './data/siteContent'

type SectionProps = {
  id: string
  number: string
  label: string
  title: string
  children: React.ReactNode
}

function Section({ id, number, label, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-ink-900 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[180px_1fr] lg:gap-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ink-500">
              {number} / {label}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink-50 sm:text-[28px]">
              {title}
            </h2>
          </div>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div id="top" className="min-h-dvh bg-ink-950 text-ink-300">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <section className="border-b border-ink-900 px-5 pt-24 pb-20 sm:px-8 sm:pt-28 sm:pb-24">
          <div className="mx-auto max-w-5xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ink-500">
              {siteConfig.role} · {siteConfig.location}
            </p>
            <h1 className="mt-6 max-w-3xl text-3xl font-semibold leading-[1.15] tracking-tight text-ink-50 sm:text-4xl lg:text-[44px]">
              {heroHeadline}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-300 sm:text-lg">
              {heroIntro}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs uppercase tracking-[0.18em]">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-ink-100 underline decoration-ink-700 decoration-1 underline-offset-[6px] transition hover:decoration-accent hover:text-accent"
              >
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer"
                className="text-ink-400 transition hover:text-ink-100"
              >
                GitHub
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-ink-400 transition hover:text-ink-100"
              >
                LinkedIn
              </a>
              {siteConfig.social.tfrrs ? (
                <a
                  href={siteConfig.social.tfrrs}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ink-400 transition hover:text-ink-100"
                >
                  TFRRS
                </a>
              ) : null}
              <a
                href={siteConfig.resumeHref}
                className="text-ink-400 transition hover:text-ink-100"
              >
                Résumé
              </a>
            </div>
            <p className="mt-12 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-500">
              <span aria-hidden className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {siteConfig.availability}
            </p>
          </div>
        </section>

        <Section id="about" number="01" label="About" title="Background">
          <div className="space-y-5 text-base leading-relaxed text-ink-200">
            {aboutBio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section id="focus" number="02" label="Focus" title="What I work on">
          <ul className="divide-y divide-ink-900">
            {pillars.map((pillar) => (
              <li key={pillar.title} className="grid gap-3 py-6 first:pt-0 sm:grid-cols-[1fr_auto] sm:gap-8">
                <div>
                  <h3 className="text-base font-semibold text-ink-50">{pillar.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-300">{pillar.body}</p>
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-ink-500 sm:justify-end sm:text-right">
                  {pillar.keywords.map((keyword) => (
                    <span key={keyword}>{keyword}</span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="work" number="03" label="Selected work" title="Research & projects">
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((project, idx) => (
              <ProjectCard key={project.title} project={project} index={idx} />
            ))}
          </div>
        </Section>

        <Section id="experience" number="04" label="Experience" title="Selected timeline">
          <Timeline items={timeline} />
        </Section>

        <Section id="contact" number="05" label="Contact" title="Get in touch">
          <div className="space-y-6">
            <p className="max-w-2xl text-base leading-relaxed text-ink-200">
              Open to research collaborations, internships, and engineering roles that
              reward curiosity with ownership. The fastest way to reach me is email.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs uppercase tracking-[0.18em]">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-ink-100 underline decoration-ink-700 decoration-1 underline-offset-[6px] transition hover:decoration-accent hover:text-accent"
              >
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer"
                className="text-ink-400 transition hover:text-ink-100"
              >
                GitHub
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-ink-400 transition hover:text-ink-100"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  )
}
