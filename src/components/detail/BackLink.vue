<script setup lang="ts">
import { RouterLink, type RouteLocationRaw } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps<{
  to: RouteLocationRaw
  label: string
}>()
</script>

<template>
  <RouterLink
    :to="to"
    class="group inline-flex min-h-11 items-center gap-2 font-semibold text-heading hover:text-accent-ink"
  >
    <AppIcon name="arrow-left" :size="18" class="transition-transform duration-200 group-hover:-translate-x-1" />
    {{ label }}
  </RouterLink>
</template>
