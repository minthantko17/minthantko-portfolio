<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
import { site } from '@/data/site'
</script>

<template>
  <section id="contact" class="container-page pb-16">
    <div
      v-reveal
      class="flex flex-wrap items-center justify-between gap-7 rounded-[28px] bg-accent px-6 py-12 text-on-accent sm:px-10 sm:py-14"
    >
      <div class="flex flex-[1_1_380px] flex-col gap-3">
        <h2 class="font-display text-[34px] leading-tight font-semibold tracking-tight">
          {{ site.contact.title }}
        </h2>
        <p class="max-w-[480px] leading-relaxed opacity-90">{{ site.contact.text }}</p>
      </div>

      <div class="flex flex-wrap gap-3">
        <a :href="`mailto:${site.email}`" class="btn bg-on-accent text-accent hover:brightness-95">
          <AppIcon name="mail" :size="18" />
          {{ site.email }}
        </a>
        <a
          v-for="social in site.socials"
          :key="social.label"
          :href="social.href"
          target="_blank"
          rel="noopener noreferrer"
          class="btn border border-on-accent/60 text-on-accent hover:border-on-accent"
        >
          {{ social.label }}
          <span class="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  </section>
</template>
