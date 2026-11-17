<script setup lang="ts">
/**
 * Store-page style gallery: a large stage plus a horizontally scrollable
 * thumbnail strip. Works with mouse, touch (swipe) and keyboard (arrow keys).
 * Portrait and landscape media can be mixed freely.
 */
import { computed, nextTick, ref, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import MediaFrame from './MediaFrame.vue'
import MediaLightbox from './MediaLightbox.vue'
import type { MediaItem } from '@/types'

const props = withDefaults(defineProps<{ items: MediaItem[]; title?: string }>(), {
  title: 'Project',
})

const SWIPE_DISTANCE = 48 // px

const index = ref(0)
const lightboxOpen = ref(false)
const strip = ref<HTMLElement | null>(null)
const thumbs = ref<HTMLElement[]>([])

const total = computed(() => props.items.length)
const current = computed(() => props.items[index.value])
const hasMany = computed(() => total.value > 1)
const playingVideo = computed(() => current.value?.type === 'video' && !!current.value?.src)

function go(target: number) {
  index.value = (target + total.value) % total.value
}

/** Keep the selected thumbnail centred without scrolling the page itself. */
async function centreThumb() {
  await nextTick()
  const el = thumbs.value[index.value]
  const box = strip.value
  if (!el || !box) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  box.scrollTo({
    left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2,
    behavior: reduced ? 'auto' : 'smooth',
  })
}
watch(index, centreThumb)

function onKeydown(event: KeyboardEvent) {
  if (!hasMany.value) return
  if (event.key === 'ArrowRight') go(index.value + 1)
  if (event.key === 'ArrowLeft') go(index.value - 1)
}

// Swipe on touch screens. Skipped over a playing video so its controls work.
let touchStartX: number | null = null
function onTouchStart(event: TouchEvent) {
  touchStartX = playingVideo.value ? null : event.changedTouches[0].clientX
}
function onTouchEnd(event: TouchEvent) {
  if (touchStartX === null || !hasMany.value) return
  const distance = event.changedTouches[0].clientX - touchStartX
  if (Math.abs(distance) > SWIPE_DISTANCE) go(index.value + (distance < 0 ? 1 : -1))
  touchStartX = null
}
</script>

<template>
  <section
    v-if="total"
    class="flex min-w-0 flex-col gap-3"
    aria-roledescription="carousel"
    :aria-label="`${title} media`"
    @keydown="onKeydown"
  >
    <!-- Stage -->
    <div
      class="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-surface-2 sm:aspect-video"
      @touchstart.passive="onTouchStart"
      @touchend.passive="onTouchEnd"
    >
      <Transition name="fade" mode="out-in">
        <MediaFrame :key="index" :item="current" variant="stage" />
      </Transition>

      <template v-if="hasMany">
        <button
          type="button"
          class="btn-icon absolute top-1/2 left-3 -translate-y-1/2 rounded-full"
          aria-label="Previous media"
          @click="go(index - 1)"
        >
          <AppIcon name="chevron-left" />
        </button>
        <button
          type="button"
          class="btn-icon absolute top-1/2 right-3 -translate-y-1/2 rounded-full"
          aria-label="Next media"
          @click="go(index + 1)"
        >
          <AppIcon name="chevron-right" />
        </button>
      </template>

      <button
        type="button"
        class="btn-icon absolute top-3 right-3"
        aria-label="View fullscreen"
        @click="lightboxOpen = true"
      >
        <AppIcon name="expand" :size="18" />
      </button>

      <p
        class="absolute top-3 left-3 rounded-full border border-line bg-surface px-3 py-1.5 text-[13px] font-medium text-muted"
        aria-live="polite"
      >
        <span class="sr-only">{{ current.label }}, </span>{{ index + 1 }} / {{ total }}
      </p>
    </div>

    <!-- Thumbnail strip: scrolls sideways, portrait and landscape tiles side by side -->
    <ul
      v-if="hasMany"
      ref="strip"
      class="scroll-strip relative flex gap-2.5 overflow-x-auto px-1 pt-1 pb-3"
    >
      <li v-for="(item, i) in items" :key="i" ref="thumbs" class="shrink-0">
        <button
          type="button"
          class="block h-20 overflow-hidden rounded-xl border-2 transition duration-200 hover:-translate-y-0.5"
          :class="[
            item.orientation === 'portrait' ? 'w-[60px]' : 'w-36',
            i === index ? 'border-accent-ink' : 'border-line opacity-75 hover:opacity-100',
          ]"
          :aria-label="`Show ${item.label}`"
          :aria-current="i === index ? 'true' : undefined"
          @click="go(i)"
        >
          <MediaFrame :item="item" variant="thumb" />
        </button>
      </li>
    </ul>

    <MediaLightbox
      v-model:open="lightboxOpen"
      v-model:index="index"
      :items="items"
      :title="title"
    />
  </section>
</template>
