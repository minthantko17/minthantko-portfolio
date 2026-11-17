import { toValue, watchEffect, type MaybeRefOrGetter } from 'vue'
import { site } from '@/data/site'

/** Keep the browser tab title in sync: "<page> · <your name>". */
export function usePageTitle(title: MaybeRefOrGetter<string | undefined>) {
  watchEffect(() => {
    const page = toValue(title)
    document.title = page ? `${page} · ${site.name}` : site.name
  })
}
