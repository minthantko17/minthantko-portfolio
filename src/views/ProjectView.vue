<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import MediaGallery from '@/components/media/MediaGallery.vue'
import BackLink from '@/components/detail/BackLink.vue'
import DetailSection from '@/components/detail/DetailSection.vue'
import FactList from '@/components/detail/FactList.vue'
import PrevNextNav from '@/components/detail/PrevNextNav.vue'
import NotFoundView from './NotFoundView.vue'
import { usePageTitle } from '@/composables/usePageTitle'
import { projects } from '@/data/projects'
import { adjacent, findBySlug } from '@/utils/collection'
import type { NeighbourLink, Project } from '@/types'

const props = defineProps<{ slug: string }>()

const project = computed(() => findBySlug(projects, props.slug))

const neighbours = computed(() => {
  const { prev, next } = adjacent(projects, props.slug)
  const toLink = (p: Project | null): NeighbourLink | null =>
    p && { to: { name: 'project', params: { slug: p.slug } }, title: p.title }
  return { prev: toLink(prev), next: toLink(next) }
})

usePageTitle(() => project.value?.title ?? 'Project not found')
</script>

<template>
  <NotFoundView v-if="!project" />

  <article v-else class="container-page pt-6 pb-16">
    <BackLink :to="{ path: '/', hash: '#projects' }" label="All projects" />

    <!-- Title -->
    <header class="rise flex flex-col gap-4 pt-8 pb-8">
      <p class="text-sm font-semibold text-muted">{{ project.category }} · {{ project.year }}</p>
      <h1
        class="font-display text-[clamp(2rem,4.5vw,3rem)] leading-[1.1] font-bold tracking-tight text-heading"
      >
        {{ project.title }}
      </h1>
      <ul class="flex flex-wrap gap-2" aria-label="Tech stack">
        <li v-for="tag in project.tags" :key="tag" class="chip">{{ tag }}</li>
      </ul>
    </header>

    <!-- Media on the left, brief on the right. Stacks on small screens. -->
    <div
      class="rise grid items-start gap-8 pb-16 lg:grid-cols-[minmax(0,1fr)_340px]"
      style="--d: 120ms"
    >
      <MediaGallery :items="project.media" :title="project.title" />

      <aside class="flex min-w-0 flex-col gap-5" aria-label="Project summary">
        <div class="flex flex-col gap-2.5">
          <h2 class="font-display text-xl font-semibold text-heading">In brief</h2>
          <p class="leading-[1.65] text-pretty">{{ project.brief }}</p>
        </div>

        <FactList :facts="project.facts" />

        <div v-if="project.links?.length" class="flex flex-wrap gap-3">
          <a
            v-for="(link, i) in project.links"
            :key="link.label"
            :href="link.href"
            target="_blank"
            rel="noopener noreferrer"
            class="btn flex-[1_1_140px]"
            :class="i === 0 ? 'btn-primary' : 'btn-secondary'"
          >
            {{ link.label }}
            <AppIcon name="arrow-up-right" :size="16" />
            <span class="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </aside>
    </div>

    <!-- Long-form details. Each block only renders when it has content. -->
    <div class="flex flex-col gap-14 pb-16">
      <DetailSection v-if="project.overview?.length" title="Overview">
        <div class="flex max-w-3xl flex-col gap-3.5">
          <p v-for="(paragraph, i) in project.overview" :key="i" class="leading-[1.7] text-pretty">
            {{ paragraph }}
          </p>
        </div>
      </DetailSection>

      <DetailSection v-if="project.features?.length" title="Key features">
        <ul class="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-4">
          <li v-for="feature in project.features" :key="feature.title" class="card flex flex-col gap-2 p-5">
            <h3 class="font-display text-[17px] font-semibold text-heading">{{ feature.title }}</h3>
            <p class="text-[15px] leading-relaxed">{{ feature.text }}</p>
          </li>
        </ul>
      </DetailSection>

      <DetailSection v-if="project.stack?.length" title="Tech stack">
        <div class="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4">
          <div v-for="group in project.stack" :key="group.group" class="card flex flex-col gap-3 p-5">
            <h3 class="text-[13px] font-semibold text-muted">{{ group.group }}</h3>
            <ul class="flex flex-wrap gap-2">
              <li
                v-for="item in group.items"
                :key="item"
                class="rounded-[9px] bg-surface-2 px-2.5 py-1 text-sm font-medium"
              >
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </DetailSection>

      <DetailSection v-if="project.challenges?.length" title="Challenges and learnings">
        <ul class="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
          <li v-for="item in project.challenges" :key="item.title" class="card flex flex-col gap-2 p-5">
            <h3 class="font-display text-[17px] font-semibold text-heading">{{ item.title }}</h3>
            <p class="text-[15px] leading-relaxed">{{ item.text }}</p>
          </li>
        </ul>
      </DetailSection>

      <DetailSection v-if="project.results?.length" title="Results">
        <div class="flex max-w-3xl flex-col gap-3.5">
          <p v-for="(paragraph, i) in project.results" :key="i" class="leading-[1.7] text-pretty">
            {{ paragraph }}
          </p>
        </div>
      </DetailSection>
    </div>

    <PrevNextNav :prev="neighbours.prev" :next="neighbours.next" noun="project" />
  </article>
</template>
