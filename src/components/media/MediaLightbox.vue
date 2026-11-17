<script setup lang="ts">
/**
 * Fullscreen media viewer built on the native <dialog>, which gives us a
 * focus trap, Esc to close and focus restore without extra code.
 *
 *   <MediaLightbox v-model:open="open" v-model:index="index" :items="media" />
 */
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import MediaFrame from './MediaFrame.vue'
import type { MediaItem } from '@/types'

const props = withDefaults(defineProps<{ items: MediaItem[]; title?: string }>(), {
  title: 'Media',
})
const open = defineModel('open', { type: Boolean, default: false })
const index = defineModel('index', { type: Number, default: 0 })

const dialog = ref<HTMLDialogElement | null>(null)
const total = computed(() => props.items.length)
const current = computed(() => props.items[index.value])
const hasMany = computed(() => total.value > 1)

function step(delta: number) {
  index.value = (index.value + delta + total.value) % total.value
}

function onKeydown(event: KeyboardEvent) {
  if (!hasMany.value) return
  if (event.key === 'ArrowRight') step(1)
  if (event.key === 'ArrowLeft') step(-1)
}

function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

watch(open, (isOpen) => {
  const el = dialog.value
  if (!el) return
  if (isOpen && !el.open) el.showModal()
  if (!isOpen && el.open) el.close()
  lockScroll(isOpen)
})

onBeforeUnmount(() => lockScroll(false))
</script>

<template>
  <dialog
    ref="dialog"
    class="lightbox"
    :aria-label="`${title}: fullscreen viewer`"
    @close="open = false"
    @keydown="onKeydown"
  >
    <div
      v-if="open && current"
      class="flex h-full w-full flex-col items-center justify-center gap-4"
      @click.self="open = false"
    >
      <div class="flex w-full max-w-6xl items-center justify-between gap-4 text-white">
        <p class="text-sm font-medium" aria-live="polite">
          {{ current.label }}
          <span v-if="hasMany" class="opacity-70">· {{ index + 1 }} / {{ total }}</span>
        </p>
        <button type="button" class="btn-icon" aria-label="Close viewer" autofocus @click="open = false">
          <AppIcon name="close" />
        </button>
      </div>

      <div class="relative h-[76dvh] w-full max-w-6xl overflow-hidden rounded-2xl bg-surface-2">
        <Transition name="fade" mode="out-in">
          <MediaFrame :key="index" :item="current" variant="stage" />
        </Transition>

        <template v-if="hasMany">
          <button
            type="button"
            class="btn-icon absolute top-1/2 left-3 -translate-y-1/2 rounded-full"
            aria-label="Previous"
            @click="step(-1)"
          >
            <AppIcon name="chevron-left" />
          </button>
          <button
            type="button"
            class="btn-icon absolute top-1/2 right-3 -translate-y-1/2 rounded-full"
            aria-label="Next"
            @click="step(1)"
          >
            <AppIcon name="chevron-right" />
          </button>
        </template>
      </div>
    </div>
  </dialog>
</template>
