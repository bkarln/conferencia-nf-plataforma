<script setup>
import { timeline } from '../data/case'
</script>

<template>
  <section class="space-y-8">
    <div class="space-y-3">
      <div class="badge badge-outline">Caminho</div>
      <h1 class="text-3xl font-semibold sm:text-4xl">Avaliação, implantação, reversão e troca de modelo</h1>
      <p class="max-w-3xl text-base-content/70">
        Trinta dias cabem para produção assistida. A esteira padrão da plataforma é o caminho,
        mesmo que o agente tenha nascido num agente de código.
      </p>
    </div>

    <ul class="timeline timeline-vertical timeline-snap-icon max-md:timeline-compact">
      <li v-for="(item, index) in timeline" :key="item.days">
        <div v-if="index > 0" class="timeline-middle">
          <span class="badge badge-primary badge-xs"></span>
        </div>
        <div v-else class="timeline-middle">
          <span class="badge badge-primary badge-xs"></span>
        </div>
        <div :class="index % 2 === 0 ? 'timeline-start mb-6 md:text-end' : 'timeline-end mb-6'">
          <time class="font-mono text-sm italic">{{ item.days }}</time>
          <div class="text-lg font-semibold">{{ item.title }}</div>
          <p class="text-sm text-base-content/70">{{ item.detail }}</p>
        </div>
        <hr v-if="index < timeline.length - 1" />
      </li>
    </ul>

    <div class="grid gap-4 md:grid-cols-2">
      <article class="card bg-base-100">
        <div class="card-body">
          <h2 class="card-title">Avaliação</h2>
          <p class="text-sm text-base-content/70">
            Cada corrida grava no MLflow as métricas por tipo de anexo. Scan e foto têm limite próprio.
            Fonte fora e permissão negada são casos obrigatórios.
          </p>
        </div>
      </article>
      <article class="card bg-base-100">
        <div class="card-body">
          <h2 class="card-title">Implantação</h2>
          <p class="text-sm text-base-content/70">
            ServiceNow abre mudança. A promoção troca o alias no MLflow e a rota no gateway.
            A recepção de arquivos continua durante a troca.
          </p>
        </div>
      </article>
      <article class="card bg-base-100">
        <div class="card-body">
          <h2 class="card-title">Reversão</h2>
          <p class="text-sm text-base-content/70">
            O alias producao volta para anterior em até 15 minutos. Notas já aprovadas entram em
            reconferência. A fila de entrada não é descartada.
          </p>
        </div>
      </article>
      <article class="card bg-base-100">
        <div class="card-body">
          <h2 class="card-title">Troca de modelo</h2>
          <p class="text-sm text-base-content/70">
            O agente chama um apelido. A troca exige o mesmo conjunto, o mesmo limite de erro e
            custo menor ou igual. Sem corrida no MLflow, o gateway recusa o novo modelo.
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
