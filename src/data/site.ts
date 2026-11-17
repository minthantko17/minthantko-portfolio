import type { NavItem } from '@/types'

/**
 * Your personal details. Everything in [brackets] is a placeholder: replace it.
 * Media paths point to files in public/ (for example '/media/photo.jpg').
 */
export const site = {
  name: '[Your Name]',
  initials: 'YN',
  role: 'Software Engineer',
  availability: 'Open to junior roles',
  location: '[City, Country]',

  headline: "Hi, I'm [Your Name]. I build [the kind of software you build].",
  intro:
    '[One or two sentences: your degree, what you enjoy working on, and what you are looking for next.]',

  /** Leave empty to show the placeholder box. */
  photo: '',
  /** For example '/media/your-name-cv.pdf'. Leave empty to hide the button. */
  cvUrl: '',

  email: 'email@example.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-username' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-username' },
  ],

  about: {
    paragraphs: [
      '[Paragraph 1: who you are, where you studied, and what got you into software engineering.]',
      '[Paragraph 2: how you like to work, what you are learning now, and what you want to do next.]',
    ],
    facts: [
      { label: 'Based in', value: '[City, Country]' },
      { label: 'Looking for', value: '[Junior / internship / remote]' },
      { label: 'Languages', value: 'English' },
      { label: 'Outside of code', value: '[Hobbies]' },
    ],
  },

  contact: {
    title: "Let's work together",
    text: '[A line inviting recruiters and teams to reach out. Mention the roles you are open to.]',
  },
}

/**
 * Header links. Each one points to a section id on the home page.
 * To add a section: add it to HomeView.vue and add a link here.
 */
export const navigation: NavItem[] = [
  { label: 'Projects', hash: '#projects' },
  { label: 'Skills', hash: '#skills' },
  { label: 'About', hash: '#about' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Certificates', hash: '#certificates' },
  { label: 'Contact', hash: '#contact' },
]
