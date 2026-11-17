/**
 * v-reveal: fade and slide an element in the first time it scrolls into view.
 *
 *   <div v-reveal>...</div>
 *   <div v-reveal="150">...</div>   // delay in ms, handy for staggering lists
 *
 * Content stays visible if JavaScript or IntersectionObserver is unavailable,
 * and the animation is skipped for visitors who prefer reduced motion.
 */
const DURATION = 700
const delays = new WeakMap()

const supported =
  typeof window !== 'undefined' &&
  'IntersectionObserver' in window &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

const observer = supported
  ? new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target
          observer.unobserve(el)
          el.classList.add('is-visible')
          // Clean up afterwards so the element's own hover transitions are not
          // slowed down by the reveal timing.
          setTimeout(() => {
            el.classList.remove('reveal', 'is-visible')
            el.style.transitionDelay = ''
          }, DURATION + (delays.get(el) ?? 0))
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
  : null

export const vReveal = {
  mounted(el, binding) {
    if (!observer) return
    const delay = Number(binding.value) || 0
    delays.set(el, delay)
    el.classList.add('reveal')
    if (delay) el.style.transitionDelay = `${delay}ms`
    observer.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
