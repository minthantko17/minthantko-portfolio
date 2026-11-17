<script setup lang="ts">
import { icons } from './icons'

withDefaults(defineProps<{ name: string; size?: number | string }>(), { size: 20 })
</script>

<template>
  <!-- Decorative by default: give the parent button or link its own label. -->
  <svg
    aria-hidden="true"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="shrink-0"
    v-html="icons[name]"
  />
</template>
