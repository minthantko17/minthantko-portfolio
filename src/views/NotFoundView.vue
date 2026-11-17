<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
</script>

<template>
  <section class="container-page flex min-h-[60dvh] flex-col items-start justify-center gap-5 py-20">
    <p class="text-sm font-semibold text-muted">404</p>
    <h1 class="font-display text-4xl font-bold tracking-tight text-heading">Page not found</h1>
    <p class="max-w-md leading-relaxed">
      That page does not exist or has moved. The home page has everything.
    </p>
    <RouterLink to="/" class="btn btn-primary">
      <AppIcon name="arrow-left" :size="18" />
      Back to home
    </RouterLink>
  </section>
</template>
