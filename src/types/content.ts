export type Project = {
  title: string
  summary: string
  stack: string[]
  role?: string
  year?: string
  status?: 'In progress' | 'Completed' | 'Shipped' | 'Research' | 'Ongoing'
  href?: string
}

export type TimelineItem = {
  period: string
  title: string
  subtitle: string
  detail: string
  kind: 'research' | 'academic' | 'engineering' | 'athletics' | 'service'
}

export type Pillar = {
  title: string
  body: string
  keywords: string[]
}
