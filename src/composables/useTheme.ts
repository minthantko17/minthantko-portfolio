import { computed, ref } from 'vue'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'

function initialTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  // index.html already applied the saved or system theme before first paint.
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

const theme = ref(initialTheme())

function setTheme(value: Theme) {
  theme.value = value
  document.documentElement.classList.toggle('dark', value === 'dark')
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Storage can be unavailable (private mode); the theme still applies.
  }
}

/** Light/dark theme, remembered between visits. */
export function useTheme() {
  const isDark = computed(() => theme.value === 'dark')
  const toggleTheme = () => setTheme(isDark.value ? 'light' : 'dark')
  return { theme, isDark, setTheme, toggleTheme }
}
