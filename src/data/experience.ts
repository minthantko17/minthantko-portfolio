import type { TimelineEntry } from '@/types'

/**
 * Education, internships, hackathons, open-source work and awards.
 * Newest first reads best.
 */
export const timeline: TimelineEntry[] = [
  {
    period: '[Mon YYYY] - [Mon YYYY]',
    title: '[Degree, e.g. B.Sc. in Computer Science]',
    organisation: '[University name]',
    description: '[Relevant coursework, GPA if strong, thesis or capstone topic.]',
  },
  {
    period: '[Mon YYYY] - [Mon YYYY]',
    title: '[Internship role]',
    organisation: '[Company name]',
    description: '[What you built or improved, the tech you used, and the result.]',
  },
  {
    period: '[Mon YYYY]',
    title: '[Hackathon, open-source contribution or award]',
    organisation: '[Event or project name]',
    description: '[One or two lines on what you did and what you achieved.]',
  },
]
