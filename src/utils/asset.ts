/**
 * Resolve a file in /public against the configured base path, so media keeps
 * working when the site is deployed to a sub-folder.
 *
 * asset('/media/shot.png') -> '/media/shot.png' (or '/my-repo/media/shot.png')
 * External URLs and empty values are returned unchanged.
 */
export function asset(path?: string | null): string {
  if (!path) return ''
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  return `${base}/${path.replace(/^\//, '')}`
}
