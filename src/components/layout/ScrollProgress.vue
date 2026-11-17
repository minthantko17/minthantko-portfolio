<script setup lang="ts">
import { useScroll } from '@/composables/useScroll'

const { progress } = useScroll()
</script>

<template>
  <!-- Reading progress. Decorative, so hidden from assistive tech. -->
  <div aria-hidden="true" class="pointer-events-none fixed inset-x-0 top-0 z-50 h-1">
    <div
      class="h-full origin-left bg-accent-ink"
      :style="{ transform: `scaleX(${progress})` }"
    ></div>
  </div>
</template>
