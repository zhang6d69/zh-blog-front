<script setup lang="ts">
import { useBlogStore } from '@/stores/blog'

const store = useBlogStore()
</script>

<template>
  <div class="flex flex-col h-full overflow-hidden p-3 md:p-6 gap-3 md:gap-6">
    <div class="shrink-0">
      <h1 class="font-headline text-xl md:text-2xl font-bold text-white tracking-tight">~/about</h1>
      <p class="font-mono text-[9px] md:text-[10px] text-outline mt-1 tracking-widest uppercase">
        SYSTEM_INFO // IDENTITY_VERIFICATION
      </p>
    </div>

    <div class="flex-1 overflow-y-auto">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-6">
        <div class="bg-[#1c1b1b] border-l-4 border-primary p-4 md:p-6">
          <div class="font-mono text-[8px] md:text-[9px] text-outline mb-3 md:mb-4 flex items-center gap-2">
            <span class="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span> 
            FINGERPRINT --VERBOSE
          </div>
          
          <div class="space-y-3 md:space-y-4 font-mono text-[10px] md:text-[11px]">
            <div class="flex justify-between border-b border-outline-variant/10 pb-2">
              <span class="text-outline">IDENTITY:</span>
              <span class="text-white">{{ store.profile.identity }}</span>
            </div>
            <div class="flex justify-between border-b border-outline-variant/10 pb-2">
              <span class="text-outline">ROLE:</span>
              <span class="text-white">{{ store.profile.role }}</span>
            </div>
            <div class="flex justify-between border-b border-outline-variant/10 pb-2">
              <span class="text-outline">ACCESS_LVL:</span>
              <span class="text-white">{{ store.profile.accessLevel }}</span>
            </div>
            <div class="flex justify-between border-b border-outline-variant/10 pb-2">
              <span class="text-outline">LOCATION:</span>
              <span class="text-white">{{ store.profile.location }}</span>
            </div>
          </div>
        </div>

        <div class="bg-[#1c1b1b] border border-outline-variant/20 p-4 md:p-6">
          <div class="font-mono text-[8px] md:text-[9px] text-outline mb-3 md:mb-4 tracking-widest uppercase">
            SKILL_MATRIX
          </div>
          
          <div class="grid grid-cols-2 gap-2 md:gap-3">
            <div 
              v-for="skill in store.profile.skills" 
              :key="skill"
              class="bg-zinc-900 px-2 md:px-3 py-1.5 md:py-2 border-l-2 border-primary/40"
            >
              <span class="font-mono text-[9px] md:text-[10px] text-white">{{ skill }}</span>
            </div>
          </div>
        </div>

        <div class="lg:col-span-2 bg-[#1c1b1b] border border-outline-variant/20 p-4 md:p-6">
          <div class="font-mono text-[8px] md:text-[9px] text-outline mb-3 md:mb-4 tracking-widest uppercase">
            SYSTEM_BIO
          </div>
          
          <p class="font-mono text-[10px] md:text-[11px] text-secondary leading-relaxed">
            {{ store.profile.bio }}
          </p>
          
          <div class="mt-4 md:mt-6 pt-3 md:pt-4 border-t border-outline-variant/10">
            <div class="font-mono text-[8px] md:text-[9px] text-outline mb-2 md:mb-3 tracking-widest uppercase">
              NETWORK_ENDPOINTS
            </div>
            <div class="flex flex-wrap gap-3 md:gap-4">
              <a 
                v-if="store.profile.social.github"
                :href="store.profile.social.github"
                target="_blank"
                class="flex items-center gap-1.5 md:gap-2 font-mono text-[9px] md:text-[10px] text-outline hover:text-primary transition-colors"
              >
                <span class="material-symbols-outlined text-xs md:text-sm">code</span>
                GITHUB
              </a>
              <a 
                v-if="store.profile.social.email"
                :href="`mailto:${store.profile.social.email}`"
                class="flex items-center gap-1.5 md:gap-2 font-mono text-[9px] md:text-[10px] text-outline hover:text-primary transition-colors"
              >
                <span class="material-symbols-outlined text-xs md:text-sm">mail</span>
                EMAIL
              </a>
              <a 
                v-if="store.profile.social.twitter"
                :href="store.profile.social.twitter"
                target="_blank"
                class="flex items-center gap-1.5 md:gap-2 font-mono text-[9px] md:text-[10px] text-outline hover:text-primary transition-colors"
              >
                <span class="material-symbols-outlined text-xs md:text-sm">tag</span>
                TWITTER
              </a>
            </div>
          </div>
        </div>

        <div class="lg:col-span-2 bg-zinc-900/50 border border-outline-variant/10 p-4 md:p-6">
          <div class="font-mono text-[8px] md:text-[9px] text-outline mb-3 md:mb-4 tracking-widest uppercase">
            SYSTEM_STATISTICS
          </div>
          
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <div class="text-center">
              <div class="font-headline text-2xl md:text-3xl font-bold text-white">{{ store.totalArticles }}</div>
              <div class="font-mono text-[8px] md:text-[9px] text-outline mt-1 uppercase tracking-wider">Articles</div>
            </div>
            <div class="text-center">
              <div class="font-headline text-2xl md:text-3xl font-bold text-white">{{ store.totalProjects }}</div>
              <div class="font-mono text-[8px] md:text-[9px] text-outline mt-1 uppercase tracking-wider">Projects</div>
            </div>
            <div class="text-center">
              <div class="font-headline text-2xl md:text-3xl font-bold text-white">{{ store.activeProjects }}</div>
              <div class="font-mono text-[8px] md:text-[9px] text-outline mt-1 uppercase tracking-wider">Active</div>
            </div>
            <div class="text-center">
              <div class="font-headline text-2xl md:text-3xl font-bold text-white">{{ store.systemStatus.stability }}</div>
              <div class="font-mono text-[8px] md:text-[9px] text-outline mt-1 uppercase tracking-wider">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
