<script setup lang="ts">
import { computed, ref } from 'vue'
import { useBlogStore } from '@/stores/blog'
import SystemClock from '@/components/ui/SystemClock.vue'
import ProfileCard from '@/components/ui/ProfileCard.vue'
import MetricCard from '@/components/ui/MetricCard.vue'
import ArticleList from '@/components/ui/ArticleList.vue'
import WalkingDog from '@/components/ui/WalkingDog.vue'
import { siteConfig } from '@/config/site.config'

const store = useBlogStore()

const activeBarIndex = ref<number | null>(null)

const maxVisitorCount = computed(() => {
  const counts = store.weeklyVisitors.map(v => v.count)
  return Math.max(...counts)
})

const getBarHeight = (count: number) => {
  const maxPx = 100
  const minPx = 10
  const percentage = count / maxVisitorCount.value
  return Math.max(percentage * maxPx, minPx) + 'px'
}

const showTooltip = (idx: number) => {
  activeBarIndex.value = idx
}

const hideTooltip = () => {
  activeBarIndex.value = null
}
</script>

<template>
  <div class="flex flex-col h-full overflow-hidden p-3 md:p-6 gap-3 md:gap-6">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-6 shrink-0">
      <div class="lg:col-span-1 font-mono text-primary leading-none select-none py-1 md:py-2 mt-2 md:mt-4 animate-fade-in">
        <div class="hidden sm:block">
          <pre class="text-[0.45rem] md:text-[0.7rem] lg:text-[0.8rem] leading-[1.2] tracking-tighter text-zinc-400 opacity-90 whitespace-pre">███████╗██╗  ██╗██╗     ██╗  ██╗ █████╗ ███╗   ██╗
╚══███╔╝██║  ██║██║     ██║  ██║██╔══██╗████╗  ██║
  ███╔╝ ███████║██║     ███████║███████║██╔██╗ ██║
 ███╔╝  ██╔══██║██║     ██╔══██║██╔══██║██║╚██╗██║
███████╗██║  ██║██║     ██║  ██║██║  ██║██║ ╚████║
╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝</pre>
        </div>
        <div class="sm:hidden font-headline text-2xl font-bold text-white tracking-tight">ZHI_HAN</div>
        <div class="font-mono text-[8px] md:text-[9px] text-outline mt-1 md:mt-2 tracking-[0.15em] md:tracking-[0.2em] flex flex-wrap gap-2 md:gap-4 uppercase">
          <span>[ SCAN_MODE: ENABLED ]</span>
          <span>[ RES: OPTIMIZED ]</span>
        </div>
      </div>
      <div class="lg:col-span-1 flex items-center animate-fade-in stagger-1">
        <WalkingDog />
      </div>
      <div class="lg:col-span-1 flex items-center animate-fade-in stagger-2">
        <SystemClock />
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-6 flex-1 min-h-0">
      <div class="lg:col-span-1 flex flex-col gap-3 md:gap-6 min-h-0 animate-slide-in-left">
        <div class="flex-1 min-h-0 overflow-hidden">
          <ProfileCard class="h-full" />
        </div>
        <div class="hidden lg:flex bg-[#1c1b1b] border border-outline-variant/20 p-5 flex-col shrink-0 h-64">
          <div class="flex items-center justify-between">
            <span class="font-mono text-xs md:text-sm text-green-400 tracking-widest">$ visitors --total</span>
            <span class="material-symbols-outlined text-lg text-primary/30">group</span>
          </div>
          <div>
            <div class="font-headline text-3xl font-bold text-white animate-soft-glow">{{ store.totalVisitors }}</div>
            <div class="font-mono text-xs text-secondary tracking-widest text-center">weekly</div>
          </div>
          <div class="flex-1 w-full flex items-end justify-between gap-1 md:gap-2 min-h-[60px] overflow-hidden">
            <div 
              v-for="(item, idx) in store.weeklyVisitors" 
              :key="idx" 
              class="flex flex-col items-center flex-1 cursor-pointer min-w-0"
              @mouseenter="showTooltip(idx)"
              @mouseleave="hideTooltip()"
              @touchstart.prevent="showTooltip(idx)"
              @touchend="hideTooltip()"
            >
              <div class="w-full flex justify-center mb-1 h-5 overflow-hidden">
                <span 
                  class="text-[9px] md:text-[10px] text-white bg-zinc-800 px-1 md:px-1.5 py-0.5 rounded transition-opacity whitespace-nowrap"
                  :class="activeBarIndex === idx ? 'opacity-100' : 'opacity-0'"
                >
                  {{ item.count }}
                </span>
              </div>
              <div class="flex-1 w-full flex items-end">
                <div 
                  class="w-full transition-all duration-300 min-h-[4px] rounded-t relative overflow-hidden"
                  :class="activeBarIndex === idx ? 'opacity-100' : 'opacity-60'"
                  :style="{ height: getBarHeight(item.count) }"
                >
                  <div class="absolute inset-0 scanline-effect"></div>
                </div>
              </div>
              <span class="text-[9px] md:text-[10px] text-outline mt-1">{{ item.day }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-2 flex flex-col min-h-0 animate-slide-in-right">
        <ArticleList :articles="store.articles.slice(0, 5)" :show-index="true" class="flex-1 min-h-[150px]" />
        
        <div class="flex flex-col sm:flex-row gap-3 md:gap-6 mt-3 md:mt-6 shrink-0">
          <div class="grid grid-cols-3 sm:flex sm:flex-col gap-2 flex-1 lg:h-64">
            <MetricCard label="LIKES" :value="String(store.totalArticles)" icon="favorite" />
            <MetricCard label="POSTS" :value="String(store.totalArticles)" icon="article" />
            <MetricCard label="PROJECTS" :value="String(store.totalProjects)" icon="folder" />
          </div>
          <div class="flex-1 bg-[#1c1b1b] border border-outline-variant/20 p-3 md:p-4 flex flex-col lg:h-64">
            <div class="flex items-center justify-between">
              <span class="font-mono text-xs md:text-sm text-green-400 tracking-widest">$ security --status</span>
              <span class="material-symbols-outlined text-lg text-primary/30">security</span>
            </div>
            <div class="flex flex-col gap-2 mt-3">
              <div class="flex items-center gap-2">
                <span class="font-mono text-xs md:text-sm text-secondary">--no-copy</span>
                <span class="font-mono text-xs md:text-sm" :class="siteConfig.features.disableCopy ? 'text-green-500' : 'text-red-500'">
                  {{ siteConfig.features.disableCopy ? '✓' : '✗' }}
                </span>
              </div>
              <div class="flex items-center gap-2">
                <span class="font-mono text-xs md:text-sm text-secondary">--no-devtools</span>
                <span class="font-mono text-xs md:text-sm" :class="siteConfig.features.disableDevTools ? 'text-green-500' : 'text-red-500'">
                  {{ siteConfig.features.disableDevTools ? '✓' : '✗' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
