<script setup lang="ts">
import { site } from '@/data/site'
</script>

<template>
  <section id="about" class="container-page pb-20 sm:pb-24">
    <div v-reveal class="card flex flex-wrap gap-10 p-6 sm:p-10">
      <div class="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
        <h2 class="font-display text-3xl font-semibold tracking-tight text-heading">About me</h2>
        <p
          v-for="(paragraph, i) in site.about.paragraphs"
          :key="i"
          class="leading-[1.7] text-pretty"
        >
          {{ paragraph }}
        </p>
      </div>

      <dl class="flex min-w-0 flex-[1_1_280px] flex-col">
        <div
          v-for="fact in site.about.facts"
          :key="fact.label"
          class="flex flex-col gap-0.5 border-b border-line py-3.5 first:pt-0 last:border-b-0 last:pb-0"
        >
          <dt class="text-[13px] text-muted">{{ fact.label }}</dt>
          <dd class="font-medium text-heading">{{ fact.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
