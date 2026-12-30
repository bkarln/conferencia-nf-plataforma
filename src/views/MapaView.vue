<template>
  <section class="space-y-8">
    <div class="space-y-3">
      <div class="badge badge-outline">Mapeamento</div>
      <h1 class="text-3xl font-semibold sm:text-4xl">Como a nota atravessa a plataforma</h1>
      <p class="max-w-3xl text-base-content/70">
        O gateway da empresa é a única porta dos modelos. Databricks guarda documento, fila e auditoria.
        MLflow registra avaliação e versão. ServiceNow conduz mudança, incidente e pedido.
      </p>
    </div>

    <div class="map-grid rounded-box border border-base-300 bg-base-100 p-4 sm:p-6">
      <div class="space-y-4">
        <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div class="rounded-box border border-base-300 bg-base-200 p-4">
            <p class="text-xs uppercase tracking-wide text-base-content/50">Entrada</p>
            <p class="font-semibold">Analista / lote</p>
            <p class="text-sm text-base-content/70">XML, PDF, scan, foto, ZIP, e-mail</p>
          </div>
          <div class="rounded-box border border-secondary/40 bg-secondary/10 p-4">
            <p class="text-xs uppercase tracking-wide text-base-content/50">Recepção</p>
            <p class="font-semibold">Hash + original</p>
            <p class="text-sm text-base-content/70">Arquivo aceito não se perde</p>
          </div>
          <div class="rounded-box border border-base-300 bg-base-200 p-4">
            <p class="text-xs uppercase tracking-wide text-base-content/50">Classificação</p>
            <p class="font-semibold">Tipo e tamanho</p>
            <p class="text-sm text-base-content/70">Caminho barato ou fila humana</p>
          </div>
          <div class="rounded-box border border-base-300 bg-base-200 p-4">
            <p class="text-xs uppercase tracking-wide text-base-content/50">Fonte</p>
            <p class="font-semibold">Pedido de compra</p>
            <p class="text-sm text-base-content/70">Leitura com permissão da analista</p>
          </div>
        </div>

        <div class="flex justify-center text-2xl font-semibold text-primary">↓</div>

        <div class="grid gap-3 md:grid-cols-3">
          <div class="rounded-box border border-primary/30 bg-primary/10 p-4">
            <p class="text-xs uppercase tracking-wide text-base-content/50">Databricks</p>
            <p class="font-semibold">Unity Catalog + Delta</p>
            <p class="text-sm text-base-content/70">Volumes, jobs, custo, linhagem</p>
          </div>
          <div class="rounded-box border border-primary/30 bg-primary/10 p-4">
            <p class="text-xs uppercase tracking-wide text-base-content/50">Domínio</p>
            <p class="font-semibold">Regras de conferência</p>
            <p class="text-sm text-base-content/70">Saldo, item, duplicidade, retenção</p>
          </div>
          <div class="rounded-box border border-primary/30 bg-primary/10 p-4">
            <p class="text-xs uppercase tracking-wide text-base-content/50">Gateway</p>
            <p class="font-semibold">Modelo residual</p>
            <p class="text-sm text-base-content/70">Só entra se a regra não fechar</p>
          </div>
        </div>

        <div class="flex justify-center text-2xl font-semibold text-primary">↓</div>

        <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div class="rounded-box border border-base-300 bg-base-200 p-4">
            <p class="text-xs uppercase tracking-wide text-base-content/50">MLflow</p>
            <p class="font-semibold">Pacote versionado</p>
            <p class="text-sm text-base-content/70">Alias producao e anterior</p>
          </div>
          <div class="rounded-box border border-warning/40 bg-warning/10 p-4">
            <p class="text-xs uppercase tracking-wide text-base-content/50">Humano</p>
            <p class="font-semibold">Aprovação</p>
            <p class="text-sm text-base-content/70">Escrita só depois do aceite</p>
          </div>
          <div class="rounded-box border border-base-300 bg-base-200 p-4">
            <p class="text-xs uppercase tracking-wide text-base-content/50">ERP</p>
            <p class="font-semibold">Gravação</p>
            <p class="text-sm text-base-content/70">Conector fora do alcance do modelo</p>
          </div>
          <div class="rounded-box border border-base-300 bg-base-200 p-4">
            <p class="text-xs uppercase tracking-wide text-base-content/50">ServiceNow</p>
            <p class="font-semibold">Mudança e incidente</p>
            <p class="text-sm text-base-content/70">Rastro auditável da promoção</p>
          </div>
        </div>
      </div>
    </div>

    <div class="grid gap-4 lg:grid-cols-3">
      <article class="card bg-base-100">
        <div class="card-body">
          <h2 class="card-title">Domínio</h2>
          <p class="text-sm text-base-content/70">Regras, tolerâncias, estados da nota e critério de entrega aprovada. Não chama modelo nem ERP.</p>
        </div>
      </article>
      <article class="card bg-base-100">
        <div class="card-body">
          <h2 class="card-title">Aplicação</h2>
          <p class="text-sm text-base-content/70">Orquestra extração, regras, modelo residual, fila humana e idempotência.</p>
        </div>
      </article>
      <article class="card bg-base-100">
        <div class="card-body">
          <h2 class="card-title">Infraestrutura</h2>
          <p class="text-sm text-base-content/70">Gateway, conectores, MLflow, Databricks, ServiceNow e cofre de segredos.</p>
        </div>
      </article>
    </div>

    <p class="text-sm text-base-content/60 lg:hidden">Deslize a tabela para o lado para ver todas as colunas.</p>
    <div class="overflow-x-auto rounded-box border border-base-300 bg-base-100">
      <table class="table">
        <thead>
          <tr>
            <th>Peça</th>
            <th>Papel</th>
            <th>Por que esta escolha</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Gateway de modelos</td>
            <td>Única saída para LLM, com cota e custo</td>
            <td>Evita chave no agente e troca de modelo por apelido</td>
          </tr>
          <tr>
            <td>Databricks + Unity Catalog</td>
            <td>Documentos, fila, auditoria e jobs</td>
            <td>Ambiente auditável e dado pessoal controlado</td>
          </tr>
          <tr>
            <td>MLflow</td>
            <td>Bakeoff, métricas e registro do pacote</td>
            <td>Troca de modelo e volta de versão rastreáveis</td>
          </tr>
          <tr>
            <td>ServiceNow</td>
            <td>Mudança, incidente e pedido</td>
            <td>A analista opera por chamado, sem falar com cluster</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
