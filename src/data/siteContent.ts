import type { Pillar, Project, TimelineItem } from '../types/content'

export const heroHeadline =
  'Reinforcement learning, immersive simulation, and systems engineered to stay calm under pressure.'

export const heroIntro =
  'Junior Computer Science student athlete at St. Thomas Aquinas College (minor, Data Science). I work on reinforcement-learning world models and VR training environments — and on the engineering practice that keeps them honest.'

export const aboutBio = [
  'I am a Junior Computer Science student at St. Thomas Aquinas College with a minor in Data Science. My work sits at the intersection of Reinforcement Learning and VR development — domains that reward careful experimentation as much as software craft.',
  'Outside of the IDE I bring the same discipline to the field as an NCAA student-athlete (rotational shot put) and as a Volunteer Firefighter. Both teach the same lesson research and engineering eventually demand: decide deliberately, execute under load, and debrief honestly.',
]

export const pillars: Pillar[] = [
  {
    title: 'Reinforcement learning & LLMs',
    body: 'Hands-on with policy and world-model methods. Currently developing a Dreamer v3 research project focused on agent evaluation, generalization, and overfitting signals.',
    keywords: ['Dreamer v3', 'World models', 'Evaluation', 'PyTorch'],
  },
  {
    title: 'VR & simulation',
    body: 'Building immersive simulations in Unity and C# for the Meta Quest platform, including a multi-scene forest fire and ecological succession environment with realistic timing pressure.',
    keywords: ['Unity', 'C#', 'Meta Quest', 'Sim design'],
  },
  {
    title: 'Algorithms & engineering',
    body: 'Daily practice in competitive programming, paired with production-minded engineering — clear interfaces, reproducible runs, and code that survives review.',
    keywords: ['Algorithms', 'Data structures', 'TypeScript', 'Python'],
  },
]

export const projects: Project[] = [
  {
    title: 'CyberRunner — Dreamer v3 RL Research',
    summary:
      'Undergraduate research on world-model reinforcement learning using Dreamer v3. Investigating evaluation methodology, sample efficiency, and the boundary between strong generalization and overfitting in long-horizon tasks.',
    stack: ['Python', 'PyTorch', 'Dreamer v3'],
    role: 'Researcher',
    year: '2025 — present',
    status: 'Research',
    href: 'https://github.com/BKaropczyc/STAC_CyberRunner',
  },
  {
    title: 'GrantGenie',
    summary:
      'Built at HackRPI 2025. A grant-discovery platform that surfaces relevant funding opportunities by querying public grant APIs, then layers in a Google Gemini-powered chat assistant that answers applicant questions and drafts full grant proposals on demand.',
    stack: ['React', 'TypeScript', 'Gemini API'],
    role: 'Builder · HackRPI 2025',
    year: '2025',
    status: 'Completed',
    href: 'https://grant-genie-ai.vercel.app/',
  },
  {
    title: 'VR Forest Fire Simulator',
    summary:
      'A seven-scene immersive training experience for Meta Quest: containment mechanics, survival timers, and an ecological-succession arc that responds to player decisions across scenes.',
    stack: ['Unity', 'C#', 'Meta Quest', 'Shader Graph'],
    role: 'Designer & engineer',
    year: '2025',
    status: 'Completed',
  },
  {
    title: 'This Portfolio Site',
    summary:
      'The site you are reading. An editorial dark theme with a single warm accent, restrained typography, and zero gradient soup — statically built and deployed to a custom domain.',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite'],
    role: 'Designer & developer',
    year: '2026',
    status: 'Shipped',
    href: 'https://github.com/GavinKopf/GavinKopf.com',
  },
]

export const timeline: TimelineItem[] = [
  {
    period: '2025 — Present',
    title: 'Dreamer v3 research — world models',
    subtitle: 'Undergraduate research',
    detail:
      'Designing experiments around agent performance evaluation: how to separate genuine generalization from memorization in long-horizon, world-model-based RL.',
    kind: 'research',
  },
  {
    period: '2025',
    title: 'Unity VR forest-fire simulator',
    subtitle: 'Meta Quest · Seven-scene experience',
    detail:
      'Containment mechanics, survival timers, and ecological succession across linked scenes — designed as a training environment, not a tech demo.',
    kind: 'engineering',
  },
  {
    period: '2023 — Present',
    title: 'B.S. Computer Science',
    subtitle: 'St. Thomas Aquinas College · Minor, Data Science',
    detail:
      'Coursework and independent projects spanning algorithms, ML systems, and software engineering, with a research-forward mindset.',
    kind: 'academic',
  },
  {
    period: 'Seasonal',
    title: 'NCAA shot put — rotational technique',
    subtitle: 'Student-athlete',
    detail:
      'Structured training, meet-day execution, and the same iterative loop as research: measure, adjust, measure again.',
    kind: 'athletics',
  },
  {
    period: 'Ongoing',
    title: 'Volunteer firefighter',
    subtitle: 'Community service',
    detail:
      'Incident response and crew coordination in time-critical environments. The decision-making habits transfer cleanly into engineering.',
    kind: 'service',
  },
]
