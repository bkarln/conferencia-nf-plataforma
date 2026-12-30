<script setup>
import { attachments } from '../data/case'
</script>

<template>
  <section class="space-y-8">
    <div class="space-y-3">
      <div class="badge badge-warning">Hipótese de trabalho</div>
      <h1 class="text-3xl font-semibold sm:text-4xl">Anexos reconstruídos do case</h1>
      <p class="max-w-3xl text-base-content/70">
        Os anexos oficiais não vieram no PDF. Estes cinco blocos cobrem definição do agente,
        implantação, avaliação, custo e cartão da plataforma. Se os originais chegarem, os números mudam.
      </p>
    </div>

    <div class="grid gap-4 lg:grid-cols-2">
      <article v-for="item in attachments" :key="item.id" class="card bg-base-100">
        <div class="card-body">
          <div class="flex items-center justify-between gap-3">
            <h2 class="card-title">Anexo {{ item.id }} — {{ item.title }}</h2>
            <span class="badge badge-ghost">hipótese</span>
          </div>
          <ul class="list-disc space-y-2 pl-5 text-sm text-base-content/80">
            <li v-for="point in item.points" :key="point">{{ point }}</li>
          </ul>
        </div>
      </article>
    </div>
  </section>
</template>
