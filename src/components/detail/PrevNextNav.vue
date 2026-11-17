<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { NeighbourLink } from '@/types'

defineProps<{
  prev?: NeighbourLink | null
  next?: NeighbourLink | null
  /** e.g. 'project' -> "Previous project" */
  noun: string
}>()
</script>

<template>
  <nav
    v-if="prev || next"
    v-reveal
    :aria-label="`More ${noun}s`"
    class="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4"
  >
    <RouterLink v-if="prev" :to="prev.to" class="card card-hover flex flex-col gap-1 p-5">
      <span class="text-[13px] text-muted">Previous {{ noun }}</span>
      <span class="font-display text-lg font-semibold text-heading">{{ prev.title }}</span>
    </RouterLink>
    <RouterLink v-if="next" :to="next.to" class="card card-hover flex flex-col gap-1 p-5 sm:text-right">
      <span class="text-[13px] text-muted">Next {{ noun }}</span>
      <span class="font-display text-lg font-semibold text-heading">{{ next.title }}</span>
    </RouterLink>
  </nav>
</template>
