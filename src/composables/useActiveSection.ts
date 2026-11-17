import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Id of the home-page section currently in view ('' when none). */
export const activeSection = ref('')

/**
 * Call from the page that owns the sections. The header reads `activeSection`
 * to highlight the matching nav link.
 */
export function useSectionObserver(ids: string[]) {
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (!('IntersectionObserver' in window)) return
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) activeSection.value = entry.target.id
        }
      },
      // A section is "active" while it crosses a band just above mid-screen.
      { rootMargin: '-35% 0px -60% 0px' },
    )
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    activeSection.value = ''
  })
}
