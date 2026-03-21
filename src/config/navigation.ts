import type { RouteRecordRaw } from 'vue-router'

export interface NavItem {
  path: string
  name: string
  label: string
  icon: string
  title: string
}

export const navItems: NavItem[] = [
  { path: '/', name: 'Home', label: '~/home', icon: 'home', title: 'ZHI_HAN // BLOG' },
  { path: '/articles', name: 'Articles', label: '~/posts', icon: 'article', title: 'POSTS // ZHI_HAN' },
  { path: '/projects', name: 'Projects', label: '~/projects', icon: 'code', title: 'PROJECTS // ZHI_HAN' },
  { path: '/about', name: 'About', label: '~/about', icon: 'info', title: 'ABOUT // ZHI_HAN' }
]

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: 'ZHI_HAN // BLOG' }
  },
  {
    path: '/articles',
    name: 'Articles',
    component: () => import('@/views/Articles.vue'),
    meta: { title: 'POSTS // ZHI_HAN' }
  },
  {
    path: '/article/:slug',
    name: 'ArticleDetail',
    component: () => import('@/views/ArticleDetail.vue'),
    meta: { title: 'POST // ZHI_HAN' }
  },
  {
    path: '/projects',
    name: 'Projects',
    component: () => import('@/views/Projects.vue'),
    meta: { title: 'PROJECTS // ZHI_HAN' }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/About.vue'),
    meta: { title: 'ABOUT // ZHI_HAN' }
  }
]
