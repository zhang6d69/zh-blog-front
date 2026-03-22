<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { Article } from '@/types'

const router = useRouter()

defineProps<{
  articles: Article[]
  showIndex?: boolean
}>()

const emit = defineEmits<{
  (e: 'select', article: Article): void
}>()

const getPermission = (article: Article) => {
  const read = 'r'
  const write = article.category === 'TECH' ? 'w' : '-'
  const exec = article.tags.length > 3 ? 'x' : '-'
  return `-${read}${write}${exec}------`
}

const navigateTo = (article: Article) => {
  emit('select', article)
  router.push(`/article/${article.slug}`)
}
</script>

<template>
  <div class="bg-[#1c1b1b] border border-outline-variant/20 flex flex-col h-full animate-fade-in">
    <div class="px-3 md:px-5 py-1.5 md:py-2.5 bg-zinc-900/50 border-b border-outline-variant/20 flex justify-between items-center shrink-0 gap-2">
      <span class="font-mono text-[10px] md:text-sm lg:text-base text-green-400 tracking-widest truncate">ls -lat ./POSTS/RECENT</span>
      <span class="font-mono text-[9px] md:text-xs lg:text-sm text-secondary shrink-0">TOTAL: {{ articles.length }}</span>
    </div>
    <div class="flex-1 min-h-0 overflow-y-auto xl:overflow-hidden xl:flex xl:flex-col">
      <div 
        v-for="(article, idx) in articles" 
        :key="article.id"
        :title="article.title"
        class="px-3 md:px-5 py-2 md:py-2.5 xl:flex-1 flex items-center justify-between group hover:bg-zinc-800 transition-all duration-200 cursor-pointer border-b border-outline-variant/10 last:border-b-0"
        @click="navigateTo(article)"
        @keydown.enter="navigateTo(article)"
        tabindex="0"
        role="button"
      >
        <div class="flex items-center gap-2 md:gap-4 min-w-0 flex-1">
          <span v-if="showIndex" class="font-mono text-[10px] md:text-xs text-outline shrink-0 w-5 md:w-6">{{ String(idx + 1).padStart(2, '0') }}</span>
          <span class="font-mono text-[9px] md:text-[10px] lg:text-xs text-primary/60 shrink-0 hidden md:block">{{ getPermission(article) }}</span>
          <span class="font-mono text-xs md:text-sm lg:text-base text-primary tracking-tight truncate flex-1">{{ article.title }}</span>
        </div>
        <div class="flex items-center gap-2 md:gap-4 lg:gap-6 shrink-0 ml-2">
          <span class="font-mono text-[9px] md:text-xs text-secondary hidden md:block">{{ article.size }}</span>
          <span class="font-mono text-[9px] md:text-xs text-outline">{{ article.date }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
