import type { TimelineItem } from '../types/content'

const kindLabel: Record<TimelineItem['kind'], string> = {
  research: 'Research',
  academic: 'Academic',
  engineering: 'Engineering',
  athletics: 'Athletics',
  service: 'Service',
}

type TimelineProps = {
  items: TimelineItem[]
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute left-[5px] top-1 bottom-1 w-px bg-ink-800"
      />
      <ol className="space-y-10">
        {items.map((item) => (
          <li
            key={`${item.period}-${item.title}`}
            className="relative pl-8"
          >
            <span
              aria-hidden
              className="absolute left-0 top-2 flex h-[11px] w-[11px] items-center justify-center rounded-full border border-ink-700 bg-ink-950"
            >
              <span className="h-[3px] w-[3px] rounded-full bg-accent" />
            </span>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-500">
              <span>{item.period}</span>
              <span aria-hidden className="text-ink-700">·</span>
              <span>{kindLabel[item.kind]}</span>
            </div>
            <h3 className="mt-2 text-base font-semibold text-ink-50">
              {item.title}
            </h3>
            <p className="text-xs text-ink-400">{item.subtitle}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-300">
              {item.detail}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
