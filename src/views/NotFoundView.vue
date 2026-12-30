<template>
  <section class="hero rounded-box bg-base-100">
    <div class="hero-content py-16 text-center">
      <div class="max-w-lg space-y-4">
        <div class="badge badge-outline">404</div>
        <h1 class="text-3xl font-semibold">Página não encontrada</h1>
        <p class="text-base-content/70">
          Esse endereço não faz parte da apresentação. Volte para a decisão de produção ou abra o mapeamento.
        </p>
        <div class="flex flex-wrap justify-center gap-3">
          <RouterLink to="/" class="btn btn-primary">Ir para a decisão</RouterLink>
          <RouterLink to="/mapa" class="btn btn-outline">Ver mapeamento</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
