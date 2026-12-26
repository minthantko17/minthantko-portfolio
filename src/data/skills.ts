import type { SkillGroup } from '@/types'

/**
 * Skill groups for the home page. These are sample values: list only what you
 * can talk about confidently in an interview.
 */
export const skillGroups: SkillGroup[] = [
  { title: 'Languages', items: ['Java', 'TypeScript', 'Go', 'Dart','SQL'] },
  { title: 'Frontend', items: ['Vue', 'Tailwind CSS', 'HTML and CSS', 'Vite', 'Flutter'] },
  { title: 'Backend', items: ['Spring Boot', 'NestJS', 'REST APIs'] },
  { title: 'Testing', items: ['JUnit', 'Mockito', 'Jest', 'Playwright', 'TSL'] },
  { title: 'Others', items: ['Git and GitHub', 'Docker', 'AWS (EC2)', 'Supabase', 'Resend'] },
]
