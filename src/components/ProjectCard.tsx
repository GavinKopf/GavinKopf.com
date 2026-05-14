import type { Project } from '../types/content'

type ProjectCardProps = {
  project: Project
  index: number
}

const shellClass =
  'group relative flex h-full flex-col gap-5 rounded-xl border border-ink-800 bg-ink-900/40 p-6 transition hover:border-ink-700 hover:bg-ink-900/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950'

function Body({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, '0')
  return (
    <>
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-ink-500">
        <span>{number}</span>
        <span className="flex items-center gap-3">
          {project.year ? <span>{project.year}</span> : null}
          {project.status ? (
            <span className="inline-flex items-center gap-1.5 text-ink-400">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              {project.status}
            </span>
          ) : null}
        </span>
      </div>
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-ink-50">
            {project.title}
          </h3>
          {project.href ? (
            <span
              aria-hidden
              className="mt-1 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full border border-ink-800 text-ink-400 transition group-hover:border-accent/60 group-hover:text-accent"
            >
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3.5 8.5 8.5 3.5" />
                <path d="M4 3.5h4.5V8" />
              </svg>
            </span>
          ) : null}
        </div>
        {project.role ? (
          <p className="text-xs text-ink-400">{project.role}</p>
        ) : null}
      </div>
      <p className="text-sm leading-relaxed text-ink-300">{project.summary}</p>
      <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 border-t border-ink-800/80 pt-4 font-mono text-[11px] uppercase tracking-wider text-ink-500">
        {project.stack.map((tech) => (
          <span key={tech} className="transition group-hover:text-ink-200">
            {tech}
          </span>
        ))}
      </div>
    </>
  )
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  if (project.href) {
    return (
      <a href={project.href} target="_blank" rel="noreferrer" className={shellClass}>
        <Body project={project} index={index} />
      </a>
    )
  }
  return (
    <div className={shellClass}>
      <Body project={project} index={index} />
    </div>
  )
}
