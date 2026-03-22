<script setup lang="ts">
import { useBlogStore } from '@/stores/blog'

const store = useBlogStore()
</script>

<template>
  <div class="bg-[#1c1b1b] border-l-4 border-primary p-3 md:p-5 flex flex-col h-full overflow-hidden">
    <div class="font-mono text-xs md:text-sm text-green-400 mb-2 md:mb-3 flex items-center gap-2 shrink-0">
      <span class="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> $ whoami --verbose
    </div>
    <div class="space-y-2 md:space-y-3 font-mono text-[9px] md:text-[11px] overflow-hidden flex-1">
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
      <div class="mt-2 md:mt-4 text-[8px] md:text-[9px] text-outline leading-relaxed uppercase tracking-wider opacity-80 flex-shrink-0">
        {{ store.profile.bio }}
      </div>
      <div class="mt-auto pt-2 md:pt-3 flex flex-wrap gap-1 md:gap-2 flex-shrink-0">
        <span 
          v-for="(skill, idx) in store.profile.skills" 
          :key="skill"
          class="px-1.5 py-0.5 text-[8px] md:text-[9px] font-mono border rounded-sm relative overflow-hidden group cursor-default"
          :class="[
            idx === 0 ? 'border-red-500/60 text-red-400 animate-red-glow' : '',
            idx === 1 ? 'border-pink-500/60 text-pink-400 animate-pink-glow' : '',
            idx === 2 ? 'border-cyan-500/60 text-cyan-400 animate-cyan-glow' : '',
            idx === 3 ? 'border-blue-500/60 text-blue-400 animate-blue-glow' : '',
            idx === 4 ? 'border-green-500/60 text-green-400 animate-green-glow' : '',
            idx === 5 ? 'border-yellow-500/60 text-yellow-400 animate-yellow-glow' : ''
          ]"
        >
          <span class="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
          <span class="relative z-10">{{ skill }}</span>
        </span>
      </div>
      <div class="mt-2 pt-2 border-t border-outline-variant/20 flex-shrink-0">
        <div class="flex items-center justify-between text-[8px] md:text-[9px] font-mono mb-1.5">
          <span class="text-red-400 animate-red-glow">HP</span>
          <span class="text-outline">████████░░ 80%</span>
        </div>
        <div class="flex items-center justify-between text-[8px] md:text-[9px] font-mono mb-1.5">
          <span class="text-cyan-400 animate-cyan-glow">STAMINA</span>
          <span class="text-outline">██████░░░░ 60%</span>
        </div>
        <div class="flex items-center justify-between text-[8px] md:text-[9px] font-mono">
          <span class="text-yellow-400 animate-yellow-glow">REP</span>
          <span class="text-outline">██████████ MAX</span>
        </div>
      </div>
    </div>
  </div>
</template>
