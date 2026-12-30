<script setup>
import { nav } from './data/case'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <div class="flex flex-col items-center gap-4 px-4 pt-6">
      <RouterLink to="/" class="flex items-center justify-center gap-3" aria-label="Ir para o início">
        <img src="/logos/vybrant.png" alt="Vybrant" class="h-8 w-auto object-contain" />
        <span class="text-lg text-base-content/50" aria-hidden="true">|</span>
        <img src="/logos/sabesp.png" alt="Sabesp" class="h-12 w-12 object-contain" />
      </RouterLink>
      <nav>
        <ul class="flex flex-wrap items-center justify-center gap-1">
          <li v-for="item in nav" :key="item.to">
            <RouterLink :to="item.to" class="btn btn-ghost btn-sm" active-class="btn-active">{{ item.label }}</RouterLink>
          </li>
        </ul>
      </nav>
    </div>

    <main class="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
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
