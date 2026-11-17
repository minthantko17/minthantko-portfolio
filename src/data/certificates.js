/**
 * Your certificates. Each one gets a row on the home page and its own page at
 * /certificates/<slug>.
 *
 * @typedef {Object} Certificate
 * @property {string} slug
 * @property {string} title
 * @property {string} issuer
 * @property {string} date
 * @property {string} tag             short topic label, e.g. 'Cloud'
 * @property {string} [image]         '/media/certificates/....png'. '' = placeholder
 * @property {'landscape'|'portrait'} [orientation]
 * @property {string} [file]          downloadable PDF
 * @property {string} [verifyUrl]     issuer's verification page
 * @property {string} [credentialId]
 * @property {string} [expires]
 * @property {string} description     what you learned
 * @property {string[]} topics
 */

/** @type {Certificate[]} */
export const certificates = [
  {
    slug: 'certificate-one',
    title: '[Certificate name 1]',
    issuer: '[Issuer]',
    date: '[Mon YYYY]',
    tag: 'Cloud',
    image: '',
    orientation: 'landscape',
    file: '',
    verifyUrl: 'https://example.com/verify',
    credentialId: '[ID]',
    expires: '[Mon YYYY or none]',
    description:
      '[Two or three sentences on what the course or exam covered and what you can now do.]',
    topics: ['[Topic 1]', '[Topic 2]', '[Topic 3]'],
  },
  {
    slug: 'certificate-two',
    title: '[Certificate name 2]',
    issuer: '[Issuer]',
    date: '[Mon YYYY]',
    tag: 'Web',
    image: '',
    orientation: 'landscape',
    file: '',
    verifyUrl: '',
    credentialId: '[ID]',
    expires: '',
    description:
      '[Two or three sentences on what the course or exam covered and what you can now do.]',
    topics: ['[Topic 1]', '[Topic 2]'],
  },
  {
    slug: 'certificate-three',
    title: '[Certificate name 3]',
    issuer: '[Issuer]',
    date: '[Mon YYYY]',
    tag: 'AI',
    image: '',
    orientation: 'portrait',
    file: '',
    verifyUrl: '',
    credentialId: '',
    expires: '',
    description:
      '[Two or three sentences on what the course or exam covered and what you can now do.]',
    topics: ['[Topic 1]', '[Topic 2]'],
  },
  {
    slug: 'certificate-four',
    title: '[Certificate name 4]',
    issuer: '[Issuer]',
    date: '[Mon YYYY]',
    tag: 'Security',
    image: '',
    orientation: 'landscape',
    file: '',
    verifyUrl: '',
    credentialId: '',
    expires: '',
    description:
      '[Two or three sentences on what the course or exam covered and what you can now do.]',
    topics: ['[Topic 1]', '[Topic 2]'],
  },
]
