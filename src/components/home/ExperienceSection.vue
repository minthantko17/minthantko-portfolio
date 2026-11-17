<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { timeline } from '@/data/experience'
</script>

<template>
  <section id="experience" class="container-page pb-20 sm:pb-24">
    <SectionHeading title="Experience and education" class="mb-8" />

    <ol class="border-t border-line">
      <li
        v-for="(entry, i) in timeline"
        :key="i"
        v-reveal="i * 80"
        class="flex flex-wrap gap-x-10 gap-y-2 border-b border-line py-6"
      >
        <p class="flex-[0_0_220px] text-[15px] font-medium text-muted">{{ entry.period }}</p>
        <div class="flex min-w-0 flex-[1_1_380px] flex-col gap-1.5">
          <h3 class="font-display text-[19px] font-semibold text-heading">{{ entry.title }}</h3>
          <p class="text-[15px] text-muted">{{ entry.organisation }}</p>
          <p class="mt-1 leading-relaxed text-pretty">{{ entry.description }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>
