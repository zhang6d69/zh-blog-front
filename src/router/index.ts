import { createRouter, createWebHistory } from 'vue-router'
import { routes } from '@/config/navigation'

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((_to, _from, next) => {
  document.title = '知寒'
  next()
})

export default router
