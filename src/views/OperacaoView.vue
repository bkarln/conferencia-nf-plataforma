<template>
  <section class="space-y-8">
    <div class="space-y-3">
      <div class="badge badge-outline">Operação</div>
      <h1 class="text-3xl font-semibold sm:text-4xl">Quem opera e quando aciona o suporte</h1>
      <p class="max-w-3xl text-base-content/70">
        A analista opera a conferência. A plataforma opera a esteira. O suporte técnico entra
        quando a falha sai do processo de negócio.
      </p>
    </div>

    <div class="grid gap-4 lg:grid-cols-2">
      <article class="card bg-base-100">
        <div class="card-body">
          <h2 class="card-title">A analista faz sozinha</h2>
          <ul class="list-disc space-y-2 pl-5 text-sm text-base-content/80">
            <li>Enviar lote e anexos, inclusive scan e foto.</li>
            <li>Acompanhar fila, custo do dia e notas em contingência.</li>
            <li>Revisar evidência e aprovar ou recusar.</li>
            <li>Tratar divergência de negócio.</li>
            <li>Conferir manualmente quando o agente estiver pausado.</li>
            <li>Marcar erro para o conjunto de teste.</li>
            <li>Pausar o agente e abrir pedido no ServiceNow.</li>
          </ul>
        </div>
      </article>
      <article class="card bg-base-100">
        <div class="card-body">
          <h2 class="card-title">Quando aciona o suporte técnico</h2>
          <ul class="list-disc space-y-2 pl-5 text-sm text-base-content/80">
            <li>Fonte ou conector fora além do combinado.</li>
            <li>Permissão, cofre ou gateway com falha.</li>
            <li>Custo dispara ou a cota pausa o gasto.</li>
            <li>Arquivos aceitos que não aparecem na fila.</li>
            <li>Mesma falha em várias notas sem causa de negócio.</li>
            <li>Troca de modelo, regra técnica ou volta de versão.</li>
            <li>Suspeita de vazamento ou versão errada no ar.</li>
          </ul>
        </div>
      </article>
    </div>

    <p class="text-sm text-base-content/60 lg:hidden">Deslize a tabela para o lado para ver quem trata cada registro.</p>
    <div class="overflow-x-auto rounded-box border border-base-300 bg-base-100">
      <table class="table">
        <thead>
          <tr>
            <th>Registro no ServiceNow</th>
            <th>Quando abre</th>
            <th>Quem trata</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Pedido</td>
            <td>Ajuda de uso ou reprocesso</td>
            <td>Suporte nível 1 ou 2</td>
          </tr>
          <tr>
            <td>Incidente</td>
            <td>Fila parada, arquivo sumido, fonte fora, custo anômalo</td>
            <td>Suporte nível 2</td>
          </tr>
          <tr>
            <td>Mudança</td>
            <td>Promover versão, trocar modelo, alterar conector</td>
            <td>Plataforma, com aprovação</td>
          </tr>
          <tr>
            <td>Problema</td>
            <td>Falso conforme repetido depois do go</td>
            <td>Plataforma + Suprimentos</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
