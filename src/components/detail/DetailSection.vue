<script setup>
defineProps({
  title: { type: String, required: true },
})
</script>

<template>
  <!-- Title on the left on large screens, stacked on small ones. -->
  <section v-reveal class="grid gap-4 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12">
    <h2 class="font-display text-2xl font-semibold text-heading">{{ title }}</h2>
    <div class="min-w-0">
      <slot />
    </div>
  </section>
</template>
