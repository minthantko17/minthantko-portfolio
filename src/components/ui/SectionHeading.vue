<script setup lang="ts">
withDefaults(defineProps<{ title: string; subtitle?: string }>(), { subtitle: '' })
</script>

<template>
  <div v-reveal class="flex flex-col gap-2">
    <h2 class="font-display text-3xl font-semibold tracking-tight text-heading">{{ title }}</h2>
    <p v-if="subtitle" class="text-muted">{{ subtitle }}</p>
  </div>
</template>
