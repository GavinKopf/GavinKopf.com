export const siteConfig = {
  name: 'Gavin Kopf',
  initials: 'GK',
  role: 'Computer Science · Researcher',
  location: 'New York',
  school: 'St. Thomas Aquinas College',
  email: 'gavinkopf0627@gmail.com',
  domain: 'yourdomain.com',
  url: 'https://yourdomain.com',
  ogTitle: 'Gavin Kopf — Computer Science & Research',
  ogDescription:
    'Computer Science student and researcher focused on reinforcement learning and VR simulation.',
  social: {
    github: 'https://github.com/yourhandle',
    linkedin: 'https://www.linkedin.com/in/yourhandle',
    tfrrs: 'https://www.tfrrs.org/athletes/8663284/St_Thomas_Aquinas/Gavin_Kopf.html',
    scholar: '',
  },
  resumeHref: '/resume.pdf',
  availability: 'Open to research and internships — Summer 2026',
} as const

export type SiteConfig = typeof siteConfig
