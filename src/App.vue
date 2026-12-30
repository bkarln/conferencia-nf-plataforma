<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { nav } from './data/case'

const route = useRoute()

watch(
  () => route.fullPath,
  () => {
    const drawer = document.getElementById('nav-drawer')
    if (drawer) drawer.checked = false
  },
)
</script>

<template>
  <div class="min-h-screen">
    <div class="drawer">
      <input id="nav-drawer" type="checkbox" class="drawer-toggle" />
      <div class="drawer-content flex min-h-screen flex-col">
        <div class="bg-neutral text-neutral-content">
          <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
            <img src="/logos/sabesp.png" alt="Sabesp" class="h-12 w-12 object-contain" />
            <p class="hidden text-center text-xs sm:block">
              Desafio Vybrant para a vaga Sabesp de Especialista em Plataforma de IA
            </p>
            <img src="/logos/vybrant.png" alt="Vybrant" class="h-8 w-auto object-contain sm:h-9" />
          </div>
        </div>

        <header class="sticky top-0 z-30 border-b border-base-300 bg-base-100/90 backdrop-blur">
          <div class="navbar mx-auto max-w-7xl px-4">
            <div class="navbar-start gap-2">
              <label for="nav-drawer" class="btn btn-ghost btn-square lg:hidden" aria-label="Abrir menu">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </label>
              <RouterLink to="/" class="flex items-center gap-3">
                <span class="grid h-10 w-10 place-items-center rounded-xl bg-primary text-sm font-semibold text-primary-content">NF</span>
                <span class="hidden sm:block">
                  <span class="block text-sm font-semibold">Conferência de NF</span>
                  <span class="block text-xs text-base-content/60">Plataforma de IA</span>
                </span>
              </RouterLink>
            </div>
            <nav class="navbar-center hidden lg:flex">
              <ul class="menu menu-horizontal gap-1 px-1">
                <li v-for="item in nav" :key="item.to">
                  <RouterLink :to="item.to" active-class="menu-active">{{ item.label }}</RouterLink>
                </li>
              </ul>
            </nav>
            <div class="navbar-end">
              <span class="badge badge-outline badge-warning">Case fictício</span>
            </div>
          </div>
        </header>

        <main class="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
          <RouterView />
        </main>

        <footer class="border-t border-base-300 bg-base-100">
          <div class="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-base-content/70">
            <div class="flex items-center justify-between gap-4 rounded-box bg-neutral px-4 py-3">
              <img src="/logos/sabesp.png" alt="Sabesp" class="h-10 w-10 object-contain" />
              <img src="/logos/vybrant.png" alt="Vybrant" class="h-7 w-auto object-contain" />
            </div>
            <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p>Proposta técnica para conferência de notas fiscais de serviço.</p>
              <p>Desafio Vybrant · vaga Sabesp. Anexos 1 a 5 são hipótese de trabalho.</p>
            </div>
          </div>
        </footer>
      </div>
      <div class="drawer-side z-40">
        <label for="nav-drawer" aria-label="Fechar menu" class="drawer-overlay"></label>
        <ul class="menu min-h-full w-72 bg-base-100 p-4">
          <li class="menu-title">Navegação</li>
          <li v-for="item in nav" :key="item.to">
            <RouterLink :to="item.to" active-class="menu-active">{{ item.label }}</RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
