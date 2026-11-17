<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import MediaFrame from '@/components/media/MediaFrame.vue'
import type { Project } from '@/types'

defineProps<{ project: Project }>()
</script>

<template>
  <RouterLink
    :to="{ name: 'project', params: { slug: project.slug } }"
    class="card card-hover group flex h-full flex-col overflow-hidden"
  >
    <div class="aspect-[16/10] overflow-hidden border-b border-line">
      <div class="h-full w-full transition-transform duration-500 group-hover:scale-105">
        <MediaFrame
          :item="{ type: 'image', src: project.cover ?? '', label: 'Cover image', alt: '' }"
          variant="cover"
        />
      </div>
    </div>

    <div class="flex flex-1 flex-col gap-3 p-5 sm:p-6">
      <p class="text-[13px] font-semibold text-muted">{{ project.category }} · {{ project.year }}</p>
      <h3 class="font-display text-[22px] font-semibold text-heading">{{ project.title }}</h3>
      <p class="leading-relaxed text-pretty">{{ project.summary }}</p>

      <ul class="mt-auto flex flex-wrap gap-2 pt-1" aria-label="Tech stack">
        <li v-for="tag in project.tags" :key="tag" class="chip">{{ tag }}</li>
      </ul>

      <span class="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-accent-ink">
        View project
        <AppIcon name="arrow-right" :size="16" class="transition-transform duration-200 group-hover:translate-x-1" />
      </span>
    </div>
  </RouterLink>
</template>
