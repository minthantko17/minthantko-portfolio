import type { SkillGroup } from '@/types'

/**
 * Skill groups for the home page. These are sample values: list only what you
 * can talk about confidently in an interview.
 */
export const skillGroups: SkillGroup[] = [
  { title: 'Languages', items: ['TypeScript', 'Python', 'Java', 'SQL'] },
  { title: 'Frontend', items: ['Vue', 'Tailwind CSS', 'HTML and CSS', 'Vite'] },
  { title: 'Backend', items: ['Node.js', 'FastAPI', 'PostgreSQL', 'REST APIs'] },
  { title: 'Tools', items: ['Git and GitHub', 'Docker', 'Figma', 'Linux'] },
]
