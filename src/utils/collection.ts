/** Find an item by its `slug`. */
export function findBySlug<T extends { slug: string }>(list: T[], slug: string): T | null {
  return list.find((item) => item.slug === slug) ?? null
}

/**
 * Previous and next items around `slug`, wrapping at the ends.
 * Returns nulls when the list has fewer than two items.
 */
export function adjacent<T extends { slug: string }>(
  list: T[],
  slug: string,
): { prev: T | null; next: T | null } {
  const index = list.findIndex((item) => item.slug === slug)
  if (index === -1 || list.length < 2) return { prev: null, next: null }
  return {
    prev: list[(index - 1 + list.length) % list.length],
    next: list[(index + 1) % list.length],
  }
}
