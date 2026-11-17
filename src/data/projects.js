/**
 * Your projects. Add a project by copying one object and changing its values;
 * it gets a card on the home page and its own page at /projects/<slug>.
 *
 * MEDIA
 * Put files in public/media/ and list them in `media`. The first item is shown
 * first. Leave `src` empty to keep a labelled placeholder slot.
 *
 * @typedef {Object} MediaItem
 * @property {'image'|'video'} type
 * @property {string} src            '/media/...' path or full URL. '' = placeholder
 * @property {string} label          short name, shown on thumbnails
 * @property {string} [alt]          describe the image for screen readers
 * @property {'landscape'|'portrait'} [orientation]  default 'landscape'
 * @property {string} [poster]       still image for a video
 *
 * @typedef {Object} Project
 * @property {string} slug           used in the URL, lowercase-with-dashes
 * @property {string} title
 * @property {string} category       also used as a filter on the home page
 * @property {string} year
 * @property {string} summary        one sentence for the card
 * @property {string} brief          short text next to the media
 * @property {string[]} tags
 * @property {string} [cover]        card image; falls back to a placeholder
 * @property {{label: string, value: string}[]} facts
 * @property {{label: string, href: string}[]} links   first one is the main button
 * @property {MediaItem[]} media
 * @property {string[]} overview     paragraphs
 * @property {{title: string, text: string}[]} features
 * @property {{group: string, items: string[]}[]} stack
 * @property {{title: string, text: string}[]} challenges
 * @property {string[]} results      paragraphs
 */

/** Placeholder media set, mixing portrait and landscape slots. */
const placeholderMedia = () => [
  { type: 'image', src: '', label: 'Poster', orientation: 'portrait' },
  { type: 'video', src: '', label: 'Demo video', orientation: 'landscape' },
  { type: 'image', src: '', label: 'Screenshot 1', orientation: 'landscape' },
  { type: 'image', src: '', label: 'Screenshot 2', orientation: 'portrait' },
  { type: 'image', src: '', label: 'Screenshot 3', orientation: 'landscape' },
  { type: 'image', src: '', label: 'Screenshot 4', orientation: 'portrait' },
]

/** Placeholder long-form content, shared by the sample projects. */
const placeholderDetails = () => ({
  brief:
    '[Three or four sentences: the problem, who it is for, and what the app does. Keep this short; the full story goes below.]',
  facts: [
    { label: 'Role', value: '[Your role]' },
    { label: 'Timeline', value: '[Mon YYYY - Mon YYYY]' },
    { label: 'Team', value: '[Solo / team of N]' },
    { label: 'Status', value: '[Live / in progress]' },
  ],
  links: [
    { label: 'Live demo', href: 'https://example.com' },
    { label: 'Source code', href: 'https://github.com/your-username/your-repo' },
  ],
  media: placeholderMedia(),
  overview: [
    '[Describe the problem this project solves and why you chose to build it.]',
    '[Explain your approach: how you planned it, the main design decisions, and how the pieces fit together.]',
  ],
  features: [
    { title: '[Feature 1]', text: '[What it does for the user.]' },
    { title: '[Feature 2]', text: '[What it does for the user.]' },
    { title: '[Feature 3]', text: '[What it does for the user.]' },
  ],
  challenges: [
    { title: 'The hard part', text: '[A specific problem you hit and how you solved it.]' },
    { title: 'What I would do next', text: '[What you learned and what you would improve.]' },
  ],
  results: [
    '[What came out of it: users, grades, performance numbers, awards or feedback. Only include what you can back up.]',
  ],
})

/** @type {Project[]} */
export const projects = [
  {
    slug: 'project-one',
    title: '[Project name 1]',
    category: 'Web',
    year: '[YEAR]',
    summary: '[One sentence: what it does and who it is for.]',
    tags: ['Vue', 'TypeScript', 'Node.js'],
    cover: '',
    stack: [
      { group: 'Frontend', items: ['Vue', 'TypeScript', 'Tailwind CSS'] },
      { group: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL'] },
      { group: 'Tools and hosting', items: ['Git', 'Docker', 'Vercel'] },
    ],
    ...placeholderDetails(),
  },
  {
    slug: 'project-two',
    title: '[Project name 2]',
    category: 'Mobile',
    year: '[YEAR]',
    summary: '[One sentence: what it does and who it is for.]',
    tags: ['Flutter', 'Firebase'],
    cover: '',
    stack: [
      { group: 'App', items: ['Flutter', 'Dart'] },
      { group: 'Backend', items: ['Firebase Auth', 'Firestore'] },
      { group: 'Tools', items: ['Git', 'Figma'] },
    ],
    ...placeholderDetails(),
  },
  {
    slug: 'project-three',
    title: '[Project name 3]',
    category: 'AI / Data',
    year: '[YEAR]',
    summary: '[One sentence: what it does and who it is for.]',
    tags: ['Python', 'PyTorch', 'FastAPI'],
    cover: '',
    stack: [
      { group: 'Model', items: ['Python', 'PyTorch'] },
      { group: 'API', items: ['FastAPI', 'Docker'] },
      { group: 'Tools', items: ['Jupyter', 'Git'] },
    ],
    ...placeholderDetails(),
  },
  {
    slug: 'project-four',
    title: '[Project name 4]',
    category: 'Web',
    year: '[YEAR]',
    summary: '[One sentence: what it does and who it is for.]',
    tags: ['Nuxt', 'PostgreSQL'],
    cover: '',
    stack: [
      { group: 'Frontend', items: ['Nuxt', 'Tailwind CSS'] },
      { group: 'Backend', items: ['PostgreSQL', 'REST API'] },
      { group: 'Tools', items: ['Git', 'Vercel'] },
    ],
    ...placeholderDetails(),
  },
]

/** Filter labels for the home page, derived from the data. */
export const projectCategories = ['All', ...new Set(projects.map((p) => p.category))]
