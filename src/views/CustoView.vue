<script setup>
import { computed } from 'vue'
import { costMix, strategies } from '../data/case'

const totalMonth = computed(() => costMix.reduce((sum, row) => sum + row.month, 0))
const weighted = computed(() => (totalMonth.value / 2000).toFixed(2).replace('.', ','))
</script>

<template>
  <section class="space-y-8">
    <div class="space-y-3">
      <div class="badge badge-outline">Custo</div>
      <h1 class="text-3xl font-semibold sm:text-4xl">Custo por entrega aprovada</h1>
      <p class="max-w-3xl text-base-content/70">
        O indicador de decisão é o custo total das execuções dividido pelas notas aceitas sem retrabalho.
        Retry, falha e OCR entram na conta.
      </p>
    </div>

    <div class="stats stats-vertical w-full bg-base-100 lg:stats-horizontal">
      <div class="stat">
        <div class="stat-title">Teste hipotético / execução</div>
        <div class="stat-value text-success">R$ 1,08</div>
        <div class="stat-desc">Parece caber no teto</div>
      </div>
      <div class="stat">
        <div class="stat-title">Teste hipotético / entrega aprovada</div>
        <div class="stat-value text-error">R$ 1,59</div>
        <div class="stat-desc">R$ 54,00 / 34 entregas</div>
      </div>
      <div class="stat">
        <div class="stat-title">Teto</div>
        <div class="stat-value">R$ 1,50</div>
        <div class="stat-desc">R$ 3.000 por mês</div>
      </div>
      <div class="stat">
        <div class="stat-title">Mix redesenhado</div>
        <div class="stat-value text-secondary">R$ {{ weighted }}</div>
        <div class="stat-desc">R$ {{ totalMonth.toLocaleString('pt-BR') }} no mês</div>
      </div>
    </div>

    <div class="alert alert-error alert-soft">
      <span>A versão atual não sobe: o custo por entrega aprovada do teste hipotético já fura R$ 1,50.</span>
    </div>

    <p class="text-sm text-base-content/60 lg:hidden">Deslize a tabela para o lado para ver custo e uso do teto.</p>
    <div class="overflow-x-auto rounded-box border border-base-300 bg-base-100">
      <table class="table">
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Notas/mês</th>
            <th>Custo alvo</th>
            <th>Custo no mês</th>
            <th>Uso do teto</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in costMix" :key="row.type">
            <td class="font-medium">{{ row.type }}</td>
            <td>{{ row.notes }}</td>
            <td>R$ {{ row.unit.toFixed(2).replace('.', ',') }}</td>
            <td>R$ {{ row.month }}</td>
            <td class="w-48">
              <progress class="progress progress-secondary" :value="row.month" max="3000"></progress>
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <th>Total</th>
            <th>2.000</th>
            <th>R$ {{ weighted }}</th>
            <th>R$ {{ totalMonth.toLocaleString('pt-BR') }}</th>
            <th>Folga de R$ {{ (3000 - totalMonth).toLocaleString('pt-BR') }}</th>
          </tr>
        </tfoot>
      </table>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <article v-for="item in strategies" :key="item.title" class="card bg-base-100">
        <div class="card-body">
          <h2 class="card-title text-lg">{{ item.title }}</h2>
          <p class="text-sm text-base-content/70">{{ item.detail }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
