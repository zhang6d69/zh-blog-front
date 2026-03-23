<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import TheHeader from '@/components/layout/TheHeader.vue'
import TheSidebar from '@/components/layout/TheSidebar.vue'
import TheFooter from '@/components/layout/TheFooter.vue'
import { siteConfig } from '@/config/site.config'

const isLoading = ref(true)
const showDevToolsWarning = ref(false)
let lastWidth = 0
let lastHeight = 0
let devToolsCheckInterval: number | null = null

const showWarning = () => {
  if (siteConfig.features.disableDevTools) {
    showDevToolsWarning.value = true
    setTimeout(() => {
      showDevToolsWarning.value = false
    }, 2000)
  }
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (siteConfig.features.disableDevTools) {
    if (e.key === 'F12' || 
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) ||
        (e.ctrlKey && (e.key === 'U' || e.key === 'u'))) {
      e.preventDefault()
      showWarning()
    }
  }
}

const handleContextMenu = (e: MouseEvent) => {
  if (siteConfig.features.disableRightClick) {
    e.preventDefault()
  }
}

const handleDevToolsOpen = () => {
  if (!siteConfig.features.disableDevTools) return

  const isMobile = /Android|webOS|iPhone|iPad|iPod/i.test(navigator.userAgent)
  
  if (isMobile) {
    return
  }

  const currentWidth = window.innerWidth
  const currentHeight = window.innerHeight
  
  const widthChanged = Math.abs(currentWidth - lastWidth)
  const heightChanged = Math.abs(currentHeight - lastHeight)

  const isEdge = /Edg/i.test(navigator.userAgent)
  
  const isOrientationChange = (
    (currentWidth > currentHeight && lastWidth < lastHeight) ||
    (currentWidth < currentHeight && lastWidth > lastHeight)
  )
  
  if (isOrientationChange && (widthChanged > 50 || heightChanged > 50)) {
    lastWidth = currentWidth
    lastHeight = currentHeight
    return
  }
  
  if (isEdge && (widthChanged > 100 || heightChanged > 100)) {
    lastWidth = currentWidth
    lastHeight = currentHeight
    return
  }
  
  lastWidth = currentWidth
  lastHeight = currentHeight

  const threshold = 160
  const widthThreshold = window.outerWidth - window.innerWidth > threshold
  const heightThreshold = window.outerHeight - window.innerHeight > threshold
  
  if (widthThreshold || heightThreshold) {
    showWarning()
  }
}

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false
  }, 800)
  
  lastWidth = window.innerWidth
  lastHeight = window.innerHeight
  
  document.addEventListener('keydown', handleKeyDown)
  document.addEventListener('contextmenu', handleContextMenu)
  
  if (siteConfig.features.disableDevTools) {
    window.addEventListener('resize', handleDevToolsOpen)
    devToolsCheckInterval = window.setInterval(() => {
      handleDevToolsOpen()
    }, 1000)
  }
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeyDown)
  document.removeEventListener('contextmenu', handleContextMenu)
  window.removeEventListener('resize', handleDevToolsOpen)
  if (devToolsCheckInterval) {
    clearInterval(devToolsCheckInterval)
  }
})
</script>

<template>
  <div v-if="isLoading" class="fixed inset-0 bg-[#131313] z-[9999] flex items-center justify-center">
    <div class="flex flex-col items-center gap-4">
      <div class="font-mono text-primary text-sm tracking-widest">INITIALIZING_SYSTEM</div>
      <div class="flex gap-1">
        <div class="w-2 h-2 bg-primary animate-bounce" style="animation-delay: 0s;"></div>
        <div class="w-2 h-2 bg-primary animate-bounce" style="animation-delay: 0.1s;"></div>
        <div class="w-2 h-2 bg-primary animate-bounce" style="animation-delay: 0.2s;"></div>
      </div>
      <div class="font-mono text-[10px] text-outline tracking-wider mt-2">
        <span class="animate-blink">_</span>
      </div>
    </div>
  </div>
  
  <Transition name="warning">
    <div 
      v-if="showDevToolsWarning" 
      class="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 backdrop-blur-sm"
    >
      <div class="bg-[#1c1b1b] border border-primary/30 p-6 md:p-8 max-w-md mx-4 animate-fade-in">
        <div class="font-mono text-sm text-red-500 mb-2 text-center font-bold tracking-widest">FBI WARNING !</div>
        <div class="font-mono text-lg md:text-xl text-primary tracking-wider">
          {{ siteConfig.messages.devToolsWarning }}
        </div>
        <div class="mt-4 flex justify-end">
          <div class="font-mono text-[10px] text-outline/40">
            <span class="animate-blink">_</span>
          </div>
        </div>
      </div>
    </div>
  </Transition>
  
  <div class="scanline-overlay"></div>
  <div 
    class="flex flex-col h-screen bg-background text-on-background font-body"
    :class="{ 'disable-copy': siteConfig.features.disableCopy }"
  >
    <TheHeader />
    <div class="flex flex-1 overflow-hidden relative">
      <TheSidebar />
      <main class="flex-1 flex flex-col h-full overflow-hidden">
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
    <TheFooter />
  </div>
</template>

<style>
.page-enter-active {
  animation: pageGlitchIn 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.page-leave-active {
  animation: pageGlitchOut 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes pageGlitchIn {
  0% {
    opacity: 0;
    transform: translateY(10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pageGlitchOut {
  0% {
    opacity: 1;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(-10px);
  }
}

@keyframes bounce {
  0%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-8px);
  }
}

.animate-bounce {
  animation: bounce 0.6s ease-in-out infinite;
}

.warning-enter-active {
  animation: warningIn 0.2s ease-out;
}

.warning-leave-active {
  animation: warningOut 0.15s ease-in;
}

@keyframes warningIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes warningOut {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(0.9);
  }
}
</style>
