<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
import { useScroll } from '@/composables/useScroll'
import { activeSection } from '@/composables/useActiveSection'
import { navigation, site } from '@/data/site'
import type { NavItem } from '@/types'

const HIDE_AFTER = 160 // px scrolled before the header may hide

const route = useRoute()
const { y, direction } = useScroll()

const menuOpen = ref(false)
const keyboardFocusInside = ref(false)

// Hide while scrolling down, show again on the first scroll up.
// Never hide while the menu is open or a keyboard user is inside the header.
const hidden = computed(
  () =>
    direction.value === 'down' &&
    y.value > HIDE_AFTER &&
    !menuOpen.value &&
    !keyboardFocusInside.value,
)
const scrolled = computed(() => y.value > 8)

const isActive = (item: NavItem) => route.name === 'home' && activeSection.value === item.hash.slice(1)

function onFocusIn(event: FocusEvent) {
  keyboardFocusInside.value = (event.target as HTMLElement).matches(':focus-visible')
}
function onFocusOut() {
  keyboardFocusInside.value = false
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') menuOpen.value = false
}

watch(() => route.fullPath, () => (menuOpen.value = false))
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 border-b transition duration-300"
    :class="[
      hidden ? '-translate-y-full' : 'translate-y-0',
      scrolled || menuOpen
        ? 'border-line bg-bg/85 backdrop-blur-md'
        : 'border-transparent bg-transparent',
    ]"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
  >
    <div class="container-page flex h-[4.5rem] items-center justify-between gap-4">
      <RouterLink
        to="/"
        class="flex items-center gap-2.5 font-display text-lg font-bold text-heading"
        aria-label="Home"
      >
        <span
          class="inline-flex size-9 items-center justify-center rounded-[10px] bg-accent text-sm text-on-accent"
        >
          {{ site.initials }}
        </span>
        <span class="hidden sm:inline">{{ site.name }}</span>
      </RouterLink>

      <div class="flex items-center gap-2">
        <!-- Desktop navigation -->
        <nav aria-label="Main" class="hidden lg:block">
          <ul class="flex items-center gap-1">
            <li v-for="item in navigation" :key="item.hash">
              <RouterLink
                :to="{ path: '/', hash: item.hash }"
                class="relative rounded-lg px-3 py-2 text-[15px] font-medium transition-colors duration-200 hover:text-accent-ink"
                :class="isActive(item) ? 'text-heading' : 'text-muted'"
                :aria-current="isActive(item) ? 'location' : undefined"
              >
                {{ item.label }}
                <span
                  class="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-accent-ink transition-transform duration-300"
                  :class="isActive(item) ? 'scale-x-100' : 'scale-x-0'"
                ></span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <ThemeToggle />

        <!-- Mobile menu button -->
        <button
          type="button"
          class="btn-icon lg:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-nav"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="menuOpen = !menuOpen"
        >
          <AppIcon :name="menuOpen ? 'close' : 'menu'" />
        </button>
      </div>
    </div>

    <!-- Mobile navigation -->
    <Transition name="fade">
      <nav
        v-show="menuOpen"
        id="mobile-nav"
        aria-label="Main"
        class="border-t border-line lg:hidden"
      >
        <ul class="container-page flex flex-col py-3">
          <li v-for="item in navigation" :key="item.hash">
            <RouterLink
              :to="{ path: '/', hash: item.hash }"
              class="flex min-h-12 items-center rounded-lg px-2 font-medium text-heading hover:text-accent-ink"
              :aria-current="isActive(item) ? 'location' : undefined"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>
    </Transition>
  </header>
</template>
