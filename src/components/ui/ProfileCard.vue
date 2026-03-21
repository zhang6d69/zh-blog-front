<script setup lang="ts">
import { useBlogStore } from '@/stores/blog'

const store = useBlogStore()
</script>

<template>
  <div class="bg-[#1c1b1b] border-l-4 border-primary p-3 md:p-5 flex flex-col h-full overflow-hidden">
    <div class="font-mono text-xs md:text-sm text-green-400 mb-2 md:mb-3 flex items-center gap-2 shrink-0">
      <span class="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> $ whoami --verbose
    </div>
    <div class="space-y-2 md:space-y-3 font-mono text-[9px] md:text-[11px] overflow-y-auto pr-1 md:pr-2">
      <div class="flex justify-between border-b border-outline-variant/10 pb-1.5 md:pb-2">
        <span class="text-outline">IDENTITY:</span>
        <span class="text-white">{{ store.profile.identity }}</span>
      </div>
      <div class="flex justify-between border-b border-outline-variant/10 pb-1.5 md:pb-2">
        <span class="text-outline">ROLE:</span>
        <span class="text-white">{{ store.profile.role }}</span>
      </div>
      <div class="flex justify-between border-b border-outline-variant/10 pb-1.5 md:pb-2">
        <span class="text-outline">ACCESS_LVL:</span>
        <span class="text-white">{{ store.profile.accessLevel }}</span>
      </div>
      <div class="flex justify-between border-b border-outline-variant/10 pb-1.5 md:pb-2">
        <span class="text-outline">LOCATION:</span>
        <span class="text-white">{{ store.profile.location }}</span>
      </div>
      <div class="mt-2 md:mt-4 text-[8px] md:text-[9px] text-outline leading-relaxed uppercase tracking-wider opacity-80 hidden md:block">
        {{ store.profile.bio }}
      </div>
    </div>
  </div>
</template>
