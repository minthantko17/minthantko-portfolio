import type { NavItem } from '@/types'

/**
 * Your personal details. Everything in [brackets] is a placeholder: replace it.
 * Media paths point to files in public/ (for example '/media/photo.jpg').
 */
export const site = {
  name: 'Min Thant Ko',
  initials: 'MT',
  role: 'Software Engineer',
  availability: 'Open to junior roles',
  location: 'Chiang Mai, Thailand',

  headline: "Hi, I'm Min Thant Ko.",
  subheadline: "Backend Engineering & Software Development",
  intro:
    'Software Engineering student focused on backend development, \
    with hand-on experience in Spring Boot and NestJS. \
    Interested in API development, database design, real-time systems, \
    and building scalable backend applications.',

  /** Leave empty to show the placeholder box. */
  photo: '/media/me/minthantko_1.jpg',
  /** Resume file or link (here: Google Drive viewer link, opens in a new tab). Leave empty to hide the button. */
  resumeUrl: 'https://drive.google.com/file/d/1V3hOrLW60GFbgYPPCXMzut301UrBNBsB/view?usp=sharing',

  email: 'minthantko101@gmail.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/minthantko17' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/minthantko' },
  ],

  about: {
    paragraphs: [
      'I am a Software Engineering student at Chiang Mai University, expected to graduate in March 2027. \
      My primary interest is backend development, particularly designing APIs, managing databases, \
      and building application logic using Java(Spring Boot) and TypeScript(NestJS).',

      'Through academic and team-based projects, I have gained practical experience \
      with database-driven applications, MVC architecture, Docker, and AWS (EC2) deployment. \
      While I enjoy understanding the entire software development process, I am particularly \
      motivated to deepen my backend engineering skills and build scalable, maintainable applications.',
    ],
    facts: [
      { label: 'Based in', value: 'Chiang Mai, Thailand' },
      { label: 'Looking for', value: 'Backend Software Engineer' },
      { label: 'Languages', value: 'English, Burmese' },
      { label: 'Outside of code', value: 'Drawing, Gaming, Watching Movies' },
    ],
  },

  contact: {
    title: "Let's build something together",
    text: 'I\'m looking for opportunities to grow as a backend engineer, \
    contribute to real-world software projects, and work with a team \
    where I can continue learning and improving. Feel free to reach out \
    for internships, junior roles, or collaborations.',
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
