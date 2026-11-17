<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { RouterView, useRouter } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import ScrollProgress from '@/components/layout/ScrollProgress.vue'
import BackToTop from '@/components/layout/BackToTop.vue'

const mainEl = ref<HTMLElement | null>(null)
const router = useRouter()

// After moving to a different page, put keyboard and screen-reader focus on
// the new content instead of leaving it on the link that was clicked.
router.afterEach((to, from) => {
  if (!from.name || to.path === from.path) return
  nextTick(() => mainEl.value?.focus({ preventScroll: true }))
})
</script>

<template>
  <a href="#main" class="skip-link">Skip to content</a>
  <ScrollProgress />
  <AppHeader />

  <main id="main" ref="mainEl" tabindex="-1" class="min-h-dvh pt-[4.5rem] outline-none">
    <RouterView v-slot="{ Component, route }">
      <Transition name="page" appear>
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </main>

  <AppFooter />
  <BackToTop />
</template>
