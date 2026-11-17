<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import MediaFrame from '@/components/media/MediaFrame.vue'
import MediaLightbox from '@/components/media/MediaLightbox.vue'
import BackLink from '@/components/detail/BackLink.vue'
import DetailSection from '@/components/detail/DetailSection.vue'
import FactList from '@/components/detail/FactList.vue'
import PrevNextNav from '@/components/detail/PrevNextNav.vue'
import NotFoundView from './NotFoundView.vue'
import { usePageTitle } from '@/composables/usePageTitle'
import { certificates } from '@/data/certificates'
import { asset } from '@/utils/asset'
import { adjacent, findBySlug } from '@/utils/collection'
import type { Certificate, Fact, MediaItem, NeighbourLink } from '@/types'

const props = defineProps<{ slug: string }>()

const certificate = computed(() => findBySlug(certificates, props.slug))
const lightboxOpen = ref(false)

const media = computed<MediaItem>(() => ({
  type: 'image',
  src: certificate.value?.image ?? '',
  label: 'Certificate',
  alt: `Certificate: ${certificate.value?.title}`,
  orientation: certificate.value?.orientation ?? 'landscape',
}))

const facts = computed<Fact[]>(() => {
  const c = certificate.value
  if (!c) return []
  return [
    { label: 'Issuer', value: c.issuer },
    { label: 'Issued', value: c.date },
    { label: 'Expires', value: c.expires ?? '' },
    { label: 'Credential ID', value: c.credentialId ?? '' },
  ]
})

const neighbours = computed(() => {
  const { prev, next } = adjacent(certificates, props.slug)
  const toLink = (c: Certificate | null): NeighbourLink | null =>
    c && { to: { name: 'certificate', params: { slug: c.slug } }, title: c.title }
  return { prev: toLink(prev), next: toLink(next) }
})

usePageTitle(() => certificate.value?.title ?? 'Certificate not found')
</script>

<template>
  <NotFoundView v-if="!certificate" />

  <article v-else class="container-page pt-6 pb-16">
    <BackLink :to="{ path: '/', hash: '#certificates' }" label="All certificates" />

    <header class="rise flex flex-col gap-3.5 pt-8 pb-8">
      <p class="text-sm font-semibold text-muted">Certificate · {{ certificate.tag }}</p>
      <h1
        class="font-display text-[clamp(2rem,4.5vw,2.8rem)] leading-[1.1] font-bold tracking-tight text-heading"
      >
        {{ certificate.title }}
      </h1>
      <p class="text-muted">{{ certificate.issuer }} · {{ certificate.date }}</p>
    </header>

    <div
      class="rise grid items-start gap-8 pb-16 lg:grid-cols-[minmax(0,1fr)_340px]"
      style="--d: 120ms"
    >
      <div class="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface-2">
        <MediaFrame :item="media" variant="stage" />
        <button
          type="button"
          class="btn-icon absolute top-3 right-3"
          aria-label="View certificate fullscreen"
          @click="lightboxOpen = true"
        >
          <AppIcon name="expand" :size="18" />
        </button>
      </div>

      <aside class="flex min-w-0 flex-col gap-5" aria-label="Certificate details">
        <FactList :facts="facts" />

        <div class="flex flex-wrap gap-3">
          <a
            v-if="certificate.verifyUrl"
            :href="certificate.verifyUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary flex-[1_1_140px]"
          >
            Verify credential
            <AppIcon name="arrow-up-right" :size="16" />
            <span class="sr-only">(opens in a new tab)</span>
          </a>
          <a
            v-if="certificate.file"
            :href="asset(certificate.file)"
            download
            class="btn btn-secondary flex-[1_1_140px]"
          >
            Download PDF
            <AppIcon name="download" :size="16" />
          </a>
        </div>
      </aside>
    </div>

    <div class="flex flex-col gap-14 pb-16">
      <DetailSection v-if="certificate.description" title="What I learned">
        <div class="flex max-w-3xl flex-col gap-4">
          <p class="leading-[1.7] text-pretty">{{ certificate.description }}</p>
          <ul v-if="certificate.topics?.length" class="flex flex-wrap gap-2" aria-label="Topics">
            <li
              v-for="topic in certificate.topics"
              :key="topic"
              class="rounded-[9px] bg-surface-2 px-2.5 py-1 text-sm font-medium"
            >
              {{ topic }}
            </li>
          </ul>
        </div>
      </DetailSection>
    </div>

    <PrevNextNav :prev="neighbours.prev" :next="neighbours.next" noun="certificate" />

    <MediaLightbox v-model:open="lightboxOpen" :items="[media]" :title="certificate.title" />
  </article>
</template>
