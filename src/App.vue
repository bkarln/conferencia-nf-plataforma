<script setup>
import { nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import { nav } from './data/case'

const route = useRoute()

function isCurrent(path) {
  return route.path === path
}

watch(
  () => route.path,
  async () => {
    await nextTick()
    document.querySelector('.dossier-tab-active')?.scrollIntoView({
      inline: 'center',
      block: 'nearest',
      behavior: 'smooth',
    })
  },
  { immediate: true },
)
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <div class="flex flex-col items-center gap-3 px-4 pt-6 pb-4">
      <RouterLink to="/" class="flex items-center justify-center gap-3" aria-label="Ir para o início">
        <img src="/logos/vybrant.png" alt="Vybrant" class="h-8 w-auto object-contain" />
        <span class="text-lg text-base-content/50" aria-hidden="true">|</span>
        <img src="/logos/sabesp.png" alt="Sabesp" class="h-12 w-12 object-contain" />
      </RouterLink>
      <p class="text-center text-xs tracking-[0.18em] text-base-content/55 uppercase">Dossiê técnico</p>
    </div>

    <nav class="dossier-tabs" aria-label="Seções do dossiê">
      <div class="dossier-tabs-scroll" role="tablist">
        <RouterLink
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          role="tab"
          class="dossier-tab"
          :class="{ 'dossier-tab-active': isCurrent(item.to) }"
          :aria-selected="isCurrent(item.to)"
          :aria-current="isCurrent(item.to) ? 'page' : undefined"
        >
          {{ item.label }}
        </RouterLink>
      </div>
    </nav>

    <main class="dossier-sheet mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-8">
      <RouterView />
    </main>

    <footer class="border-t border-base-300">
      <div class="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-6 text-center text-sm text-base-content/70">
        <RouterLink to="/" class="flex items-center justify-center gap-3" aria-label="Ir para o início">
          <img src="/logos/vybrant.png" alt="Vybrant" class="h-7 w-auto object-contain" />
          <span class="text-base-content/50" aria-hidden="true">|</span>
          <img src="/logos/sabesp.png" alt="Sabesp" class="h-10 w-10 object-contain" />
        </RouterLink>
        <div class="flex flex-col gap-2">
          <p>Proposta técnica para conferência de notas fiscais de serviço.</p>
          <p>Desafio Vybrant · vaga Sabesp. Anexos 1 a 5 são hipótese de trabalho.</p>
        </div>
      </div>
    </footer>
  </div>
</template>
