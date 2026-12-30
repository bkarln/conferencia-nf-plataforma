<script setup>
import { documents } from '../data/case'
</script>

<template>
  <section class="space-y-8">
    <div class="space-y-3">
      <div class="badge badge-outline">Recepção</div>
      <h1 class="text-3xl font-semibold sm:text-4xl">Tipos de anexo e tamanhos</h1>
      <p class="max-w-3xl text-base-content/70">
        A recepção aceita o que a área realmente recebe. Cada tipo segue um caminho de custo diferente.
        Arquivo inválido vai para a fila humana. Nenhum arquivo aceito some.
      </p>
    </div>

    <p class="text-sm text-base-content/60 lg:hidden">Deslize a tabela para o lado para ver caminho e custo.</p>
    <div class="overflow-x-auto rounded-box border border-base-300 bg-base-100">
      <table class="table table-zebra">
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Tamanho típico</th>
            <th>Teto aceito</th>
            <th>Caminho</th>
            <th>Custo alvo</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in documents" :key="row.type">
            <td class="font-medium">{{ row.type }}</td>
            <td>{{ row.typical }}</td>
            <td>{{ row.limit }}</td>
            <td>{{ row.path }}</td>
            <td>{{ row.cost }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <article class="card bg-base-100">
        <div class="card-body">
          <h2 class="card-title">Integridade</h2>
          <ul class="list-disc space-y-2 pl-5 text-sm text-base-content/80">
            <li>Gravar o original no volume com hash antes de processar.</li>
            <li>Registrar tipo, tamanho, páginas e origem.</li>
            <li>Idempotência por hash + número da nota + pedido.</li>
            <li>ZIP com caminho relativo perigoso é recusado.</li>
            <li>Limite de 30 páginas. Acima disso, fila humana.</li>
          </ul>
        </div>
      </article>
      <article class="card bg-base-100">
        <div class="card-body">
          <h2 class="card-title">Qualidade mínima</h2>
          <ul class="list-disc space-y-2 pl-5 text-sm text-base-content/80">
            <li>XML válido segue o caminho barato.</li>
            <li>PDF com texto nativo evita OCR.</li>
            <li>Scan ou foto abaixo da confiança mínima vira inconclusivo.</li>
            <li>Vários anexos da mesma nota: XML manda, PDF só confere.</li>
            <li>Arquivo ilegível não vira campo inventado.</li>
          </ul>
        </div>
      </article>
    </div>
  </section>
</template>
