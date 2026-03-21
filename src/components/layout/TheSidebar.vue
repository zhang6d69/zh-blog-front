<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { navItems } from '@/config/navigation'

const route = useRoute()
const router = useRouter()
const isCollapsed = ref(false)

const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
}

const isActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const navigateTo = (path: string) => {
  router.push(path)
}
</script>

<template>
  <aside 
    :class="[
      'hidden lg:flex flex-col bg-zinc-900 border-r border-[#474747]/20 shrink-0 h-full transition-all duration-300 ease-in-out',
      isCollapsed ? 'w-14' : 'w-56'
    ]"
  >
    <div class="px-4 py-4 flex items-center justify-between border-b border-outline-variant/10 overflow-hidden">
      <div class="overflow-hidden transition-opacity duration-200" :class="isCollapsed ? 'opacity-0 w-0' : 'opacity-100'">
        <div class="text-xl font-black font-mono text-white tracking-tight whitespace-nowrap">ls -la</div>
        <div class="font-mono text-xs text-outline uppercase tracking-widest mt-0.5 whitespace-nowrap">total {{ navItems.length }}</div>
      </div>
      <button 
        @click="toggleCollapse"
        class="material-symbols-outlined text-outline hover:text-primary transition-colors text-[18px] shrink-0"
        :class="isCollapsed ? 'mx-auto' : ''"
      >
        {{ isCollapsed ? 'keyboard_arrow_right' : 'keyboard_arrow_left' }}
      </button>
    </div>
    
    <div class="flex flex-col font-mono text-sm tracking-wider">
      <div 
        v-for="item in navItems" 
        :key="item.path"
        :title="isCollapsed ? item.label : ''"
        :class="[
          isActive(item.path) 
            ? 'bg-white text-black font-bold' 
            : 'text-secondary hover:bg-zinc-800 hover:text-white',
          'p-3 flex items-center transition-all duration-300 ease-in-out cursor-pointer',
          isCollapsed ? 'justify-center' : 'gap-3'
        ]"
        @click="navigateTo(item.path)"
        @keydown.enter="navigateTo(item.path)"
        tabindex="0"
        role="button"
      >
        <span class="material-symbols-outlined text-lg shrink-0 transition-transform duration-300">{{ item.icon }}</span> 
        <span class="truncate transition-opacity duration-200" :class="isCollapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'">{{ item.label }}</span>
      </div>
    </div>
    
    <div class="mt-auto p-3 border-t border-outline-variant/10">
      <div 
        :class="[
          'flex items-center gap-2 p-2 bg-zinc-800/50 transition-all duration-300 ease-in-out overflow-hidden',
          isCollapsed ? 'justify-center' : ''
        ]"
      >
        <div class="w-6 h-6 bg-green-500/20 flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-[12px] text-green-400">check_circle</span>
        </div>
        <div class="transition-opacity duration-200 overflow-hidden" :class="isCollapsed ? 'opacity-0 w-0' : 'opacity-100'">
          <div class="text-[10px] font-mono font-bold text-white truncate whitespace-nowrap">online</div>
          <div class="text-[9px] font-mono text-green-400 whitespace-nowrap">● active</div>
        </div>
      </div>
    </div>
  </aside>
</template>
