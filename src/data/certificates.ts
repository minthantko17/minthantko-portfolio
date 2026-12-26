import type { Certificate } from '@/types'

/**
 * Your certificates. Each one gets a row on the home page and its own page at
 * /certificates/<slug>.
 */

export const certificates: Certificate[] = [
  {
    slug: 'certificate-sap',
    title: 'ASEAN Data Science Explorers 2024 Enablement – SAP Analytics Cloud and SAP Build Apps training',
    issuer: 'SAP South East Asia -Asian Foundation - Thate Pan Hub',
    date: 'March 2024',
    tag: 'SAP',
    image: '../../public/media/certificate/SAP-training-session.jpg',
    orientation: 'landscape',
    file: '',
    verifyUrl: '',
    credentialId: '',
    expires: '',
    description:
      'Learned how to use SAP Analytics Cloud and SAP Build Apps for data analysis and application development.',
    topics: [],
  },
  {
    slug: 'certificate-hackathon-participation',
    title: 'Digital Creative Hackathon 2024 participation',
    issuer: 'Chiang Mai University',
    date: 'July 2024',
    tag: 'Hackathon',
    image: '../../public/media/certificate/hackathon-participation.jpg',
    orientation: 'landscape',
    file: '',
    verifyUrl: '',
    credentialId: '',
    expires: '',
    description:
      '',
    topics: [],
  },
  {
    slug: 'tech-sw-dev-forage',
    title: 'Citi ICG Technology Software Development Job Simulation - Forage',
    issuer: 'Forage',
    date: 'November 2025',
    tag: 'Software Engineering',
    image: '../../public/media/certificate/tech-sw-dev-job-simul.jpg',
    orientation: 'landscape',
    file: '',
    verifyUrl: '',
    credentialId: '',
    expires: '',
    description:
      '[Two or three sentences on what the course or exam covered and what you can now do.]',
    topics: [],
  },
  {
    slug: 'certificate-four',
    title: 'Walmart USA Advanced Software Engineering Virtual Experience Program - Forage',
    issuer: 'Forage',
    date: 'January 2026',
    tag: 'Software Engineering',
    image: '../../public/media/certificate/adv-sw-eng-job-simul.jpg',
    orientation: 'landscape',
    file: '',
    verifyUrl: '',
    credentialId: '',
    expires: '',
    description:
      '',
    topics: [],
  },
]
