export type Orientation = 'landscape' | 'portrait'

export interface MediaItem {
  type: 'image' | 'video'
  /** '/media/...' path or full URL. '' = placeholder */
  src: string
  /** Short name, shown on thumbnails */
  label: string
  /** Describe the image for screen readers */
  alt?: string
  /** Default 'landscape' */
  orientation?: Orientation
  /** Still image for a video */
  poster?: string
}

export interface Fact {
  label: string
  value: string
}

export interface Project {
  /** Used in the URL, lowercase-with-dashes */
  slug: string
  title: string
  /** Also used as a filter on the home page */
  category: string
  year: string
  /** One sentence for the card */
  summary: string
  /** Short text next to the media */
  brief: string
  tags: string[]
  /** Card image; falls back to a placeholder */
  cover?: string
  facts: Fact[]
  /** First one is the main button */
  links: { label: string; href: string }[]
  media: MediaItem[]
  overview: string[]
  features: { title: string; text: string }[]
  stack: { group: string; items: string[] }[]
  challenges: { title: string; text: string }[]
  results?: string[]
}

export interface Certificate {
  slug: string
  title: string
  issuer: string
  date: string
  /** Short topic label, e.g. 'Cloud' */
  tag: string
  /** '/media/certificates/....png'. '' = placeholder */
  image?: string
  orientation?: Orientation
  /** Downloadable PDF */
  file?: string
  /** Issuer's verification page */
  verifyUrl?: string
  credentialId?: string
  expires?: string
  /** What you learned */
  description: string
  topics: string[]
}

export interface TimelineEntry {
  period: string
  title: string
  organisation: string
  description: string
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface NavItem {
  label: string
  hash: string
}

/** Link target + label used by PrevNextNav. */
export interface NeighbourLink {
  to: { name: string; params: Record<string, string> }
  title: string
}
