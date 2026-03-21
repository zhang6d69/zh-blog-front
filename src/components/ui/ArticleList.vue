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
  <div class="bg-[#1c1b1b] border border-outline-variant/20 flex flex-col flex-1 min-h-0 animate-fade-in h-full">
    <div class="px-3 md:px-4 py-1.5 md:py-2 bg-zinc-900/50 border-b border-outline-variant/20 flex justify-between items-center shrink-0">
      <span class="font-mono text-xs md:text-sm text-green-400 tracking-widest">ls -lat ./POSTS/RECENT</span>
      <span class="font-mono text-[10px] md:text-xs text-secondary">TOTAL: {{ articles.length }}_NODES</span>
    </div>
    <div class="flex-1 flex flex-col min-h-0">
      <div 
        v-for="(article, idx) in articles" 
        :key="article.id"
        :title="article.title"
        class="px-3 md:px-4 flex-1 flex items-center justify-between group hover:bg-zinc-800 transition-all duration-200 cursor-pointer card-hover min-h-0"
        @click="navigateTo(article)"
        @keydown.enter="navigateTo(article)"
        tabindex="0"
        role="button"
      >
        <div class="flex items-center gap-2 md:gap-4 min-w-0 flex-1">
          <span v-if="showIndex" class="font-mono text-[10px] md:text-xs text-outline shrink-0">{{ String(idx + 1).padStart(2, '0') }}</span>
          <span class="font-mono text-[9px] md:text-[10px] text-primary/60 shrink-0 hidden sm:block">{{ getPermission(article) }}</span>
          <span class="font-mono text-xs md:text-sm text-primary tracking-tight truncate max-w-[120px] md:max-w-[180px] lg:max-w-[220px]">{{ article.title }}</span>
        </div>
        <div class="flex items-center gap-2 md:gap-6 shrink-0 ml-2">
          <span class="font-mono text-[9px] md:text-[10px] text-secondary hidden sm:block">{{ article.size }}</span>
          <span class="font-mono text-[9px] md:text-[10px] text-outline">{{ article.date }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
