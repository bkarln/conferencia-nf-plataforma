<script setup>
import { blockers, context } from '../data/case'
</script>

<template>
  <section class="space-y-8">
    <div class="hero rounded-box bg-primary text-primary-content">
      <div class="hero-content w-full flex-col items-start gap-6 px-6 py-10 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-3xl space-y-4">
          <div class="badge badge-secondary">Desafio Vybrant · vaga Sabesp</div>
          <h1 class="text-3xl font-semibold leading-tight sm:text-5xl">
            Produção assistida em 30 dias. Autonomia de gravação fica bloqueada.
          </h1>
          <p class="max-w-2xl text-base text-primary-content/80 sm:text-lg">
            O agente lê, cruza, explica e recomenda. A analista aprova qualquer escrita.
            Se o modelo cair, a conferência manual continua e nenhuma nota aceita se perde.
          </p>
        </div>
        <div class="flex flex-wrap gap-3">
          <RouterLink to="/mapa" class="btn btn-secondary">Ver mapeamento</RouterLink>
          <RouterLink to="/custo" class="btn btn-outline border-primary-content/40 text-primary-content hover:bg-primary-content hover:text-primary">
            Ver custo
          </RouterLink>
        </div>
      </div>
    </div>

    <div class="stats stats-vertical w-full bg-base-100 shadow-none lg:stats-horizontal">
      <div class="stat">
        <div class="stat-title">Volume</div>
        <div class="stat-value text-2xl">{{ context.volume }}</div>
        <div class="stat-desc">{{ context.hours }} de conferência manual</div>
      </div>
      <div class="stat">
        <div class="stat-title">Teste</div>
        <div class="stat-value text-2xl">{{ context.sample }}</div>
        <div class="stat-desc">Resultado considerado satisfatório pela analista</div>
      </div>
      <div class="stat">
        <div class="stat-title">Prazo</div>
        <div class="stat-value text-2xl">{{ context.deadline }}</div>
        <div class="stat-desc">Pedido da área de Suprimentos</div>
      </div>
      <div class="stat">
        <div class="stat-title">Teto</div>
        <div class="stat-value text-2xl">{{ context.capNote }}</div>
        <div class="stat-desc">{{ context.capMonth }} por mês</div>
      </div>
    </div>

    <div class="grid gap-4 lg:grid-cols-2">
      <div class="alert alert-error alert-soft">
        <div>
          <h2 class="font-semibold">O que impede produção plena</h2>
          <p>Escrita automática, avaliação rasa e custo por entrega aprovada acima do teto.</p>
        </div>
      </div>
      <div class="alert alert-success alert-soft">
        <div>
          <h2 class="font-semibold">O que pode entrar com prazo</h2>
          <p>Recepção durável, modo sombra e produção assistida em recorte, com aprovação humana.</p>
        </div>
      </div>
    </div>

    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <article v-for="item in blockers" :key="item.title" class="card bg-base-100">
        <div class="card-body">
          <h3 class="card-title text-lg">{{ item.title }}</h3>
          <p class="text-sm text-base-content/70">{{ item.detail }}</p>
        </div>
      </article>
    </div>

    <div class="card bg-base-100">
      <div class="card-body gap-4">
        <h2 class="card-title">Leitura simples para a área</h2>
        <p>
          Hoje são cerca de 400 horas por mês para 2.000 notas. O agente pode reduzir esse tempo
          se pedir ajuda só no que não fecha. Cada nota pode custar até R$ 1,50. O risco principal
          é aceitar nota errada. Por isso a pessoa aprova. E se o agente parar, a conferência
          continua no processo manual.
        </p>
      </div>
    </div>
  </section>
</template>
