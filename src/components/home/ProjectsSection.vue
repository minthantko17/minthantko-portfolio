<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ProjectCard from './ProjectCard.vue'
import { projectCategories, projects } from '@/data/projects'

const activeCategory = ref('All')

const visibleProjects = computed(() =>
  activeCategory.value === 'All'
    ? projects
    : projects.filter((project) => project.category === activeCategory.value),
)
</script>

<template>
  <section id="projects" class="container-page pb-20 sm:pb-24">
    <div class="mb-8 flex flex-wrap items-end justify-between gap-5">
      <SectionHeading
        title="Projects"
        subtitle="Things I designed, built and shipped. Open one for the full story."
      />

      <div v-reveal class="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        <button
          v-for="category in projectCategories"
          :key="category"
          type="button"
          class="min-h-11 rounded-full border px-4 text-sm font-semibold transition duration-200"
          :class="
            category === activeCategory
              ? 'border-accent bg-accent text-on-accent'
              : 'border-line bg-surface text-heading hover:border-accent-ink'
          "
          :aria-pressed="category === activeCategory"
          @click="activeCategory = category"
        >
          {{ category }}
        </button>
      </div>
    </div>

    <TransitionGroup
      tag="ul"
      name="grid"
      class="grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-6"
    >
      <li v-for="project in visibleProjects" :key="project.slug">
        <ProjectCard :project="project" />
      </li>
    </TransitionGroup>

    <p class="sr-only" aria-live="polite">
      Showing {{ visibleProjects.length }} of {{ projects.length }} projects
    </p>
  </section>
</template>
