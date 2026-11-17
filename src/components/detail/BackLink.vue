<script setup>
import { RouterLink } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps({
  to: { type: [String, Object], required: true },
  label: { type: String, required: true },
})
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
