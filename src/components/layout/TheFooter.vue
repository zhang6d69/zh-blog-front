<script setup lang="ts">
import { useBlogStore } from '@/stores/blog'

const store = useBlogStore()
</script>

<template>
  <footer class="h-8 shrink-0 flex items-center justify-between px-4 md:px-6 z-50 bg-black border-t border-[#474747]/20 font-mono text-[8px] md:text-[9px] uppercase tracking-[0.15em] md:tracking-[0.2em] text-[#C7C6C6]">
    <div class="truncate mr-2">
      <span class="hidden sm:inline">SYS_STATUS: OPERATIONAL // </span>UPTIME: {{ store.systemStatus.uptime }}<span class="hidden md:inline"> // STABILITY: {{ store.systemStatus.stability }}</span>
    </div>
    <div class="shrink-0 text-outline">
      authored by ZH
    </div>
  </footer>
</template>
