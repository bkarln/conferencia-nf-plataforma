<script setup>
import { continuity } from '../data/case'
</script>

<template>
  <section class="space-y-8">
    <div class="space-y-3">
      <div class="badge badge-outline">Continuidade</div>
      <h1 class="text-3xl font-semibold sm:text-4xl">O uso do sistema não perde serviço</h1>
      <p class="max-w-3xl text-base-content/70">
        Serviço, aqui, é a conferência da nota. A área precisa seguir o pagamento mesmo se modelo,
        OCR, gateway ou job falharem.
      </p>
    </div>

    <div class="stats stats-vertical w-full bg-base-100 lg:stats-horizontal">
      <div class="stat">
        <div class="stat-title">Perda de nota aceita</div>
        <div class="stat-value text-success">RPO 0</div>
      </div>
      <div class="stat">
        <div class="stat-title">Volta de versão ou modo manual</div>
        <div class="stat-value">15 min</div>
      </div>
      <div class="stat">
        <div class="stat-title">Troca de versão</div>
        <div class="stat-value text-2xl">Fila segue</div>
      </div>
      <div class="stat">
        <div class="stat-title">Contingência</div>
        <div class="stat-value text-2xl">Manual</div>
      </div>
    </div>

    <p class="text-sm text-base-content/60 lg:hidden">Deslize a tabela para o lado para ver a ação do sistema.</p>
    <div class="overflow-x-auto rounded-box border border-base-300 bg-base-100">
      <table class="table table-zebra">
        <thead>
          <tr>
            <th>Falha</th>
            <th>O que a usuária vê</th>
            <th>O que o sistema faz</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in continuity" :key="row.fail">
            <td class="font-medium">{{ row.fail }}</td>
            <td>{{ row.view }}</td>
            <td>{{ row.action }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
