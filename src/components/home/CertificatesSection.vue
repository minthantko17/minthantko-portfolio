<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import { certificates } from '@/data/certificates'
</script>

<template>
  <section id="certificates" class="container-page pb-20 sm:pb-24">
    <SectionHeading
      title="Certificates"
      subtitle="Courses and credentials I have completed."
      class="mb-7"
    />

    <ul v-reveal class="card overflow-hidden">
      <li
        v-for="certificate in certificates"
        :key="certificate.slug"
        class="border-b border-line last:border-b-0"
      >
        <div
          class="flex min-h-[76px] flex-wrap items-center gap-x-5 gap-y-2.5 px-5 py-4 sm:px-6"
        >
          <div class="flex min-w-0 flex-[1_1_260px] flex-col gap-1">
            <span class="font-display text-lg font-semibold text-heading">
              {{ certificate.title }}
            </span>
            <span class="text-sm text-muted">{{ certificate.issuer }} · {{ certificate.date }}</span>
          </div>

          <span class="chip">{{ certificate.tag }}</span>
        </div>
      </li>
    </ul>
  </section>
</template>
