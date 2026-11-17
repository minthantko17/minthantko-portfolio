<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import MediaFrame from '@/components/media/MediaFrame.vue'
import { certificates } from '@/data/certificates'
</script>

<template>
  <section id="certificates" class="container-page pb-20 sm:pb-24">
    <SectionHeading
      title="Certificates"
      subtitle="Open a certificate to see the document and what it covered."
      class="mb-7"
    />

    <!-- Text first: quick to scan. A small preview slides in on hover or focus. -->
    <ul v-reveal class="card overflow-hidden">
      <li
        v-for="certificate in certificates"
        :key="certificate.slug"
        class="border-b border-line last:border-b-0"
      >
        <RouterLink
          :to="{ name: 'certificate', params: { slug: certificate.slug } }"
          class="group flex min-h-[76px] flex-wrap items-center gap-x-5 gap-y-2.5 px-5 py-4 transition-colors duration-200 hover:bg-surface-2 focus-visible:bg-surface-2 sm:px-6"
        >
          <div class="flex min-w-0 flex-[1_1_260px] flex-col gap-1">
            <span class="font-display text-lg font-semibold text-heading">
              {{ certificate.title }}
            </span>
            <span class="text-sm text-muted">{{ certificate.issuer }} · {{ certificate.date }}</span>
          </div>

          <span class="chip">{{ certificate.tag }}</span>

          <span
            aria-hidden="true"
            class="hidden h-[60px] w-[88px] translate-x-3 overflow-hidden rounded-lg border border-line opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block"
          >
            <MediaFrame
              :item="{ type: 'image', src: certificate.image ?? '', label: 'Preview' }"
              variant="thumb"
            />
          </span>

          <span
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors duration-200 group-hover:text-accent-ink"
          >
            View details
            <AppIcon name="arrow-right" :size="16" class="transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>
