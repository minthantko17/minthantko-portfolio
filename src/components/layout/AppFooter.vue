<script setup lang="ts">
import { site } from '@/data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="container-page flex flex-wrap items-center justify-between gap-3 pt-4 pb-12 text-sm text-muted">
    <span>© {{ year }} {{ site.name }}</span>
    <ul class="flex flex-wrap gap-5">
      <li v-for="social in site.socials" :key="social.label">
        <a :href="social.href" target="_blank" rel="noopener noreferrer" class="link-quiet">
          {{ social.label }}
          <span class="sr-only">(opens in a new tab)</span>
        </a>
      </li>
      <li>
        <a :href="`mailto:${site.email}`" class="link-quiet">Email</a>
      </li>
    </ul>
  </footer>
</template>
