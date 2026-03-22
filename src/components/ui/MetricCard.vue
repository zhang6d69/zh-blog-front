<script setup lang="ts">
defineProps<{
  label: string
  value: string
  icon: string
}>()
</script>

<template>
  <div class="bg-[#1c1b1b] p-2 md:p-3 flex flex-col justify-between relative overflow-hidden border border-outline-variant/20 animate-fade-in flex-1 h-16 md:h-20 min-w-0">
    <div class="flex items-center justify-between gap-1">
      <span class="font-mono text-[10px] md:text-xs lg:text-sm text-green-400 tracking-widest truncate">$ {{ label.toLowerCase() }}</span>
      <span class="material-symbols-outlined text-sm md:text-base text-primary/30 shrink-0">{{ icon }}</span>
    </div>
    <div class="font-headline text-base md:text-lg font-bold text-white animate-soft-glow">{{ value }}</div>
  </div>
</template>
