import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

/**
 * To add a page: create a view in src/views/ and add a route here.
 * Detail views are lazy-loaded so the home page stays small.
 */
const routes = [
  { path: '/', name: 'home', component: HomeView },
  {
    path: '/projects/:slug',
    name: 'project',
    component: () => import('@/views/ProjectView.vue'),
    props: true,
  },
  {
    path: '/certificates/:slug',
    name: 'certificate',
    component: () => import('@/views/CertificateView.vue'),
    props: true,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Back/forward: return to where the visitor was.
    if (savedPosition) return savedPosition
    // Section links such as /#projects.
    if (to.hash) {
      const samePage = to.path === from.path
      return {
        el: to.hash,
        top: 88,
        behavior: samePage && !prefersReducedMotion() ? 'smooth' : 'auto',
      }
    }
    return { top: 0, behavior: 'auto' }
  },
})

export default router
