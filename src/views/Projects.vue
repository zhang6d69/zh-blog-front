<script setup lang="ts">
import { ref, computed } from 'vue'
import { useBlogStore } from '@/stores/blog'
import type { Project } from '@/types'

const store = useBlogStore()

const selectedStatus = ref<string>('ALL')

const statusOptions = ['ALL', 'ACTIVE', 'DEVELOPMENT', 'ARCHIVED']

const filteredProjects = computed(() => {
  if (selectedStatus.value === 'ALL') return store.projects
  return store.projects.filter(p => p.status === selectedStatus.value)
})

const getStatusColor = (status: Project['status']) => {
  switch (status) {
    case 'ACTIVE': return 'text-green-400'
    case 'DEVELOPMENT': return 'text-yellow-400'
    case 'ARCHIVED': return 'text-outline'
    default: return 'text-outline'
  }
}

const getStatusPermission = (status: Project['status']) => {
  switch (status) {
    case 'ACTIVE': return '-rwxr-xr-x'
    case 'DEVELOPMENT': return '-rw-r--r--'
    case 'ARCHIVED': return '-r--r--r--'
    default: return '-rw-r--r--'
  }
}

const getTechColor = (tech: string) => {
  const colors = [
    'text-cyan-400 border-cyan-400/30',
    'text-blue-400 border-blue-400/30',
    'text-yellow-400 border-yellow-400/30',
    'text-pink-400 border-pink-400/30',
    'text-orange-400 border-orange-400/30',
    'text-sky-400 border-sky-400/30',
    'text-amber-400 border-amber-400/30',
    'text-red-400 border-red-400/30',
    'text-purple-400 border-purple-400/30',
    'text-teal-400 border-teal-400/30',
    'text-indigo-400 border-indigo-400/30',
    'text-rose-400 border-rose-400/30',
  ]
  let hash = 0
  for (let i = 0; i < tech.length; i++) {
    hash = tech.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}
</script>

<template>
  <div class="flex flex-col h-full overflow-hidden p-3 md:p-6 gap-3 md:gap-6">
    <div class="shrink-0 animate-fade-in">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4">
        <div>
          <h1 class="font-headline text-lg md:text-xl font-bold text-white tracking-tight">~/projects</h1>
          <p class="font-mono text-[10px] md:text-xs text-outline mt-1 tracking-widest uppercase">
            TOTAL: {{ filteredProjects.length }} PROJECTS // {{ store.activeProjects }} ACTIVE
          </p>
        </div>
      </div>
      
      <div class="flex flex-wrap gap-1.5 md:gap-2 mt-3 md:mt-4">
        <button 
          v-for="status in statusOptions" 
          :key="status"
          @click="selectedStatus = status"
          :class="[
            selectedStatus === status 
              ? 'bg-white text-black' 
              : 'bg-zinc-800 text-secondary hover:bg-zinc-700 hover:text-white',
            'px-1.5 md:px-2 py-0.5 font-mono text-[10px] md:text-xs uppercase tracking-wider transition-colors'
          ]"
        >
          [{{ status }}]
        </button>
      </div>
    </div>

    <div class="flex-1 overflow-y-auto">
      <div class="grid gap-3 md:gap-4">
        <div
          v-for="(project, index) in filteredProjects"
          :key="project.id"
          class="bg-[#1c1b1b] border border-outline-variant/20 p-3 md:p-5 hover:border-primary/40 transition-colors group animate-fade-in-soft"
          :style="{ animationDelay: `${index * 0.03}s` }"
        >
          <div class="flex flex-col gap-2 md:gap-3">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0 flex-1">
                <span class="font-mono text-xs md:text-sm text-outline shrink-0">{{ String(index).padStart(2, '0') }}</span>
                <h2 class="font-mono text-sm md:text-base text-white tracking-tight truncate group-hover:text-green-400 transition-colors">
                  {{ project.title }}
                </h2>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="font-mono text-[10px] md:text-xs text-outline/60 hidden md:block">{{ getStatusPermission(project.status) }}</span>
                <span 
                  :class="getStatusColor(project.status)"
                  class="font-mono text-[10px] md:text-xs uppercase tracking-wider"
                >
                  [{{ project.status }}]
                </span>
              </div>
            </div>
            
            <p class="font-mono text-xs md:text-sm text-outline leading-relaxed">
              {{ project.description }}
            </p>
            
            <div class="flex items-center justify-between gap-2">
              <div class="flex flex-wrap gap-1.5 md:gap-2">
                <span 
                  v-for="tech in project.tech" 
                  :key="tech"
                  class="font-sans text-[10px] md:text-xs border px-1.5 md:px-2 py-0.5"
                  :class="getTechColor(tech)"
                >
                  {{ tech }}
                </span>
              </div>
              <div class="flex items-center gap-3 md:gap-4 shrink-0">
                <a 
                  v-if="project.github"
                  :href="project.github"
                  target="_blank"
                  class="flex items-center gap-1 font-mono text-[10px] md:text-xs text-outline hover:text-primary transition-colors"
                >
                  <span class="material-symbols-outlined text-xs md:text-sm">code</span>
                  <span class="hidden sm:inline">GITHUB</span>
                </a>
                <a 
                  v-if="project.link"
                  :href="project.link"
                  target="_blank"
                  class="flex items-center gap-1 font-mono text-[10px] md:text-xs text-outline hover:text-primary transition-colors"
                >
                  <span class="material-symbols-outlined text-xs md:text-sm">open_in_new</span>
                  <span class="hidden sm:inline">DEMO</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
