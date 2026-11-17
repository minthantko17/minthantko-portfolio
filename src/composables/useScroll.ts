import { ref } from 'vue'

/**
 * Shared scroll state. One passive listener serves every component that needs
 * it (header, progress bar, back-to-top button).
 *
 *   y         current scroll position in px
 *   progress  0..1, how far down the page the visitor is
 *   direction 'up' | 'down'
 */
const y = ref(0)
const progress = ref(0)
const direction = ref<'up' | 'down'>('up')

const DIRECTION_THRESHOLD = 6 // ignore tiny jitters
let started = false
let ticking = false
let lastY = 0

function measure() {
  ticking = false
  const current = Math.max(0, window.scrollY)
  const scrollable = document.documentElement.scrollHeight - window.innerHeight

  if (Math.abs(current - lastY) > DIRECTION_THRESHOLD) {
    direction.value = current > lastY ? 'down' : 'up'
    lastY = current
  }
  y.value = current
  progress.value = scrollable > 0 ? Math.min(1, current / scrollable) : 0
}

function requestMeasure() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(measure)
}

function start() {
  started = true
  window.addEventListener('scroll', requestMeasure, { passive: true })
  window.addEventListener('resize', requestMeasure, { passive: true })
  // Page height changes when routes change or images load.
  if ('ResizeObserver' in window) {
    new ResizeObserver(requestMeasure).observe(document.body)
  }
  measure()
}

export function useScroll() {
  if (!started && typeof window !== 'undefined') start()
  return { y, progress, direction }
}
