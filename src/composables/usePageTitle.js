import { toValue, watchEffect } from 'vue'
import { site } from '@/data/site'

/** Keep the browser tab title in sync: "<page> · <your name>". */
export function usePageTitle(title) {
  watchEffect(() => {
    const page = toValue(title)
    document.title = page ? `${page} · ${site.name}` : site.name
  })
}
