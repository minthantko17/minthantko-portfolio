<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { skillGroups } from '@/data/skills'
</script>

<template>
  <section id="skills" class="container-page pb-20 sm:pb-24">
    <SectionHeading title="Skills" class="mb-8" />

    <div class="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-5">
      <div
        v-for="(group, i) in skillGroups"
        :key="group.title"
        v-reveal="i * 80"
        class="card flex flex-col gap-4 p-6"
      >
        <h3 class="font-display text-[17px] font-semibold text-heading">{{ group.title }}</h3>
        <ul class="flex flex-wrap gap-2">
          <li
            v-for="skill in group.items"
            :key="skill"
            class="rounded-[10px] bg-surface-2 px-3 py-1.5 text-sm font-medium transition-colors duration-200 hover:bg-accent hover:text-on-accent"
          >
            {{ skill }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
