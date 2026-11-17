<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { useScroll } from '@/composables/useScroll'

const SHOW_AFTER = 500 // px scrolled before the button appears

const { y } = useScroll()
const visible = computed(() => y.value > SHOW_AFTER)

function toTop() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  // Send keyboard focus back to the start of the page as well.
  document.getElementById('main')?.focus({ preventScroll: true })
}
</script>

<template>
  <Transition name="pop">
    <button
      v-if="visible"
      type="button"
      aria-label="Back to top"
      class="fixed right-5 bottom-5 z-30 inline-flex size-12 items-center justify-center rounded-full bg-accent text-on-accent shadow-lg transition duration-200 hover:-translate-y-1 hover:brightness-110 sm:right-8 sm:bottom-8"
      @click="toTop"
    >
      <AppIcon name="arrow-up" />
    </button>
  </Transition>
</template>
