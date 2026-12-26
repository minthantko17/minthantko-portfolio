<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import { site } from '@/data/site'
import { asset } from '@/utils/asset'
</script>

<template>
  <section class="container-page grid items-center gap-12 pt-14 pb-20 sm:pt-20 sm:pb-24 md:grid-cols-[minmax(0,1fr)_280px] lg:grid-cols-[minmax(0,1fr)_360px]">
    <div class="flex min-w-0 flex-col items-start gap-6">
      <p
        class="rise inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-sm text-muted"
      >
        <span class="relative flex size-2">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-ink opacity-60"></span>
          <span class="relative inline-flex size-2 rounded-full bg-accent-ink"></span>
        </span>
        {{ site.availability }} · {{ site.location }}
      </p>

      <h1
        class="rise font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.08] font-bold tracking-tight text-balance text-heading"
        style="--d: 80ms"
      >
        {{ site.headline }}
      </h1>
      <h3
        class="rise font-display text-[clamp(1.2rem,2.5vw,1.8rem)] leading-[1.4] font-medium tracking-normal text-balance text-heading/80"
        style="--d: 160ms"
      >
        {{ site.subheadline }}
      </h3>

      <p class="rise max-w-xl text-lg leading-relaxed text-pretty" style="--d: 160ms">
        {{ site.intro }}
      </p>

      <div class="rise flex flex-wrap gap-3" style="--d: 240ms">
        <RouterLink :to="{ path: '/', hash: '#projects' }" class="btn btn-primary group">
          View projects
          <AppIcon name="arrow-right" :size="18" class="transition-transform duration-200 group-hover:translate-x-1" />
        </RouterLink>
        <a
          v-if="site.resumeUrl"
          :href="asset(site.resumeUrl)"
          target="_blank"
          rel="noopener"
          class="btn btn-secondary"
        >
          View Resume
          <AppIcon name="arrow-up-right" :size="18" />
        </a>
        <RouterLink v-else :to="{ path: '/', hash: '#contact' }" class="btn btn-secondary">
          Get in touch
        </RouterLink>
      </div>

      <ul class="rise flex flex-wrap gap-5 text-[15px] font-medium" style="--d: 320ms">
        <li v-for="social in site.socials" :key="social.label">
          <a
            :href="social.href"
            target="_blank"
            rel="noopener noreferrer"
            class="link-quiet inline-flex items-center gap-1"
          >
            {{ social.label }}
            <AppIcon name="arrow-up-right" :size="14" />
            <span class="sr-only">(opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a :href="`mailto:${site.email}`" class="link-quiet">{{ site.email }}</a>
        </li>
      </ul>
    </div>

    <div class="rise order-first mx-auto w-full max-w-[360px] min-w-0 md:order-none" style="--d: 200ms">
      <div class="float aspect-[4/4.6] overflow-hidden rounded-[28px] border border-line">
        <img
          v-if="site.photo"
          :src="asset(site.photo)"
          :alt="`Portrait of ${site.name}`"
          class="h-full w-full object-cover"
        />
        <div
          v-else
          class="stripes flex h-full w-full flex-col items-center justify-center gap-2.5 text-sm text-muted"
        >
          <AppIcon name="user" :size="40" />
          Your photo
        </div>
      </div>
    </div>
  </section>
</template>
