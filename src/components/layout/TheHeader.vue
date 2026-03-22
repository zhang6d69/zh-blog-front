<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { siteConfig } from '@/config/site.config'

const router = useRouter()
const route = useRoute()
const mobileMenuOpen = ref(false)
const userIP = ref('N/A')
const loadTime = ref(0)

const currentPath = computed(() => {
  const path = route.path
  if (path === '/') return '~'
  if (path.startsWith('/article/')) return '~/posts'
  if (path === '/articles') return '~/posts'
  if (path === '/projects') return '~/projects'
  if (path === '/about') return '~/about'
  return '~'
})

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

const navigateTo = (path: string) => {
  closeMobileMenu()
  router.push(path)
}

const getUserIP = async (): Promise<string> => {
  if (!siteConfig.features.enableIPFetch) return 'N/A'
  
  const apis = [
    'https://ipv4.ipify.org?format=json',
    'https://api.ipify.org?format=json',
    'https://ipv4.seeip.org/jsonip'
  ]
  
  for (const api of apis) {
    try {
      const response = await fetch(api)
      const data = await response.json()
      return data.ip || 'N/A'
    } catch {
      continue
    }
  }
  return 'N/A'
}

onMounted(async () => {
  const pageStart = (window as any).__PAGE_START__
  if (pageStart) {
    loadTime.value = Date.now() - pageStart
  }
  
  if (siteConfig.features.enableIPFetch) {
    const ip = await getUserIP()
    userIP.value = ip
  }
})

onUnmounted(() => {
  closeMobileMenu()
})
</script>

<template>
  <nav class="flex justify-between items-center w-full px-4 md:px-6 h-8 shrink-0 z-50 bg-black border-b border-[#474747]/20">
    <div 
      class="text-sm md:text-base font-bold tracking-widest font-mono text-white hover:text-primary transition-colors cursor-pointer" 
      @click="navigateTo('/')"
      @keydown.enter="navigateTo('/')"
      tabindex="0"
      role="button"
    >
      <span class="text-green-400">root</span><span class="text-outline">@</span><span class="text-green-400">zhihan</span><span class="text-outline">:</span><span class="text-cyan-400">{{ currentPath }}</span><span class="text-green-400">#</span><span class="inline-block w-2 h-4 bg-green-400 ml-0.5 animate-pulse align-middle"></span>
    </div>
    <div class="flex items-center gap-4">
      <div class="hidden md:flex items-center gap-4 font-mono text-[10px] text-outline">
        <div class="flex items-center gap-2">
          <span class="material-symbols-outlined text-[12px]">public</span>
          <span class="text-primary">{{ userIP }}</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="material-symbols-outlined text-[12px]">speed</span>
          <span class="text-primary">{{ loadTime }}ms</span>
        </div>
      </div>
      <button 
        class="md:hidden material-symbols-outlined text-white text-[16px] cursor-pointer hover:text-primary transition-colors"
        @click="toggleMobileMenu"
      >
        {{ mobileMenuOpen ? 'close' : 'menu' }}
      </button>
    </div>
  </nav>
  
  <Teleport to="body">
    <Transition name="mobile-menu">
      <div v-if="mobileMenuOpen" class="fixed inset-0 z-[100] md:hidden">
        <div class="absolute inset-0 bg-black/80" @click="closeMobileMenu"></div>
        <div class="absolute top-8 left-0 right-0 bg-zinc-900 border-b border-outline-variant/20">
          <div class="p-3 border-b border-outline-variant/10 flex items-center justify-between">
            <div class="flex items-center gap-2 font-mono text-[10px] text-outline">
              <span class="material-symbols-outlined text-[12px]">public</span>
              <span class="text-primary">{{ userIP }}</span>
            </div>
            <div class="flex items-center gap-2 font-mono text-[10px] text-outline">
              <span class="material-symbols-outlined text-[12px]">speed</span>
              <span class="text-primary">{{ loadTime }}ms</span>
            </div>
          </div>
          <div class="flex flex-col p-3 gap-1">
            <div 
              class="flex items-center gap-3 p-2 font-mono text-[11px] uppercase tracking-wider text-secondary hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
              @click="navigateTo('/')"
              @keydown.enter="navigateTo('/')"
              tabindex="0"
              role="button"
            >
              <span class="material-symbols-outlined text-sm">home</span> ~/HOME
            </div>
            <div 
              class="flex items-center gap-3 p-2 font-mono text-[11px] uppercase tracking-wider text-secondary hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
              @click="navigateTo('/articles')"
              @keydown.enter="navigateTo('/articles')"
              tabindex="0"
              role="button"
            >
              <span class="material-symbols-outlined text-sm">article</span> ~/POSTS
            </div>
            <div 
              class="flex items-center gap-3 p-2 font-mono text-[11px] uppercase tracking-wider text-secondary hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
              @click="navigateTo('/projects')"
              @keydown.enter="navigateTo('/projects')"
              tabindex="0"
              role="button"
            >
              <span class="material-symbols-outlined text-sm">terminal</span> ~/PROJECTS
            </div>
            <div 
              class="flex items-center gap-3 p-2 font-mono text-[11px] uppercase tracking-wider text-secondary hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
              @click="navigateTo('/about')"
              @keydown.enter="navigateTo('/about')"
              tabindex="0"
              role="button"
            >
              <span class="material-symbols-outlined text-sm">info</span> ~/ABOUT
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.2s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
}

.mobile-menu-enter-active > div:last-child,
.mobile-menu-leave-active > div:last-child {
  transition: transform 0.2s ease;
}

.mobile-menu-enter-from > div:last-child,
.mobile-menu-leave-to > div:last-child {
  transform: translateY(-10px);
}
</style>
