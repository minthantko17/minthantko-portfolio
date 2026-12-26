<script setup lang="ts">
/**
 * Renders one media item: an image, a video, or a labelled placeholder when
 * the item has no `src` yet.
 *
 * variant:
 *   'stage'  large view. Media is fully visible (object-contain), so portrait
 *            and landscape files both fit without cropping.
 *   'thumb'  small tile in a strip (cropped to fill).
 *   'cover'  card image (cropped to fill).
 */
import { computed } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { asset, youtubeId } from '@/utils/asset'
import type { MediaItem } from '@/types'

const props = withDefaults(
  defineProps<{
    item: MediaItem
    variant?: 'stage' | 'thumb' | 'cover'
  }>(),
  { variant: 'stage' },
)

const src = computed(() => asset(props.item.src))
const ytId = computed(() => (props.item.type === 'video' ? youtubeId(props.item.src) : ''))
const poster = computed(() =>
  asset(props.item.poster) ||
  (ytId.value ? `https://i.ytimg.com/vi/${ytId.value}/hqdefault.jpg` : ''),
)
const isVideo = computed(() => props.item.type === 'video')
const isStage = computed(() => props.variant === 'stage')
const isPortrait = computed(() => props.item.orientation === 'portrait')
const label = computed(() => props.item.label || (isVideo.value ? 'Video' : 'Image'))
const alt = computed(() => props.item.alt || label.value)
</script>

<template>
  <!-- YouTube video, embedded on the stage -->
  <iframe
    v-if="ytId && isStage"
    :key="ytId"
    :src="`https://www.youtube-nocookie.com/embed/${ytId}?rel=0`"
    :title="alt"
    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowfullscreen
    referrerpolicy="strict-origin-when-cross-origin"
    class="h-full w-full border-0 bg-black"
  ></iframe>

  <!-- Video, playable on the stage -->
  <video
    v-else-if="isVideo && src && isStage"
    :key="src"
    :src="src"
    :poster="poster || undefined"
    :aria-label="alt"
    controls
    playsinline
    preload="metadata"
    class="h-full w-full bg-black object-contain"
  ></video>

  <!-- Video, shown as a still in thumbnails and covers -->
  <div v-else-if="isVideo && src" class="stripes relative h-full w-full">
    <img v-if="poster" :src="poster" alt="" loading="lazy" class="h-full w-full object-cover" />
    <span class="absolute inset-0 flex items-center justify-center text-heading">
      <AppIcon name="play" :size="28" />
    </span>
  </div>

  <!-- Image -->
  <img
    v-else-if="src"
    :src="src"
    :alt="variant === 'thumb' ? '' : alt"
    :loading="isStage ? 'eager' : 'lazy'"
    class="h-full w-full"
    :class="isStage ? 'object-contain' : 'object-cover'"
  />

  <!-- Placeholder: no file yet -->
  <div v-else class="flex h-full w-full items-center justify-center">
    <div
      class="stripes flex flex-col items-center justify-center gap-2 p-3 text-center text-muted"
      :class="
        isStage && isPortrait ? 'aspect-[3/4] h-full border-x border-line' : 'h-full w-full'
      "
    >
      <AppIcon :name="isVideo ? 'play' : 'image'" :size="isStage ? 44 : 20" />
      <!-- Narrow portrait thumbnails show the icon only; the button carries the label. -->
      <span
        v-if="!(variant === 'thumb' && isPortrait)"
        class="font-semibold"
        :class="isStage ? 'text-[15px] text-heading' : 'text-xs'"
      >
        {{ label }}
      </span>
      <span v-if="isStage" class="max-w-[30ch] text-[13px]">
        {{ isPortrait ? 'Portrait' : 'Landscape' }} slot. Add a file to public/media and set its
        path in src/data.
      </span>
    </div>
  </div>
</template>
