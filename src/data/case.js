export const context = {
  volume: '2.000 notas/mês',
  manual: '12 min/nota',
  hours: '400 h/mês',
  sample: '50 notas',
  deadline: '30 dias',
  capNote: 'R$ 1,50',
  capMonth: 'R$ 3.000',
}

export const nav = [
  { to: '/', label: 'Decisão' },
  { to: '/mapa', label: 'Mapeamento' },
  { to: '/anexos', label: 'Anexos' },
  { to: '/documentos', label: 'Documentos' },
  { to: '/custo', label: 'Custo' },
  { to: '/continuidade', label: 'Continuidade' },
  { to: '/operacao', label: 'Operação' },
  { to: '/caminho', label: 'Caminho' },
]

export const blockers = [
  {
    title: 'Escrita automática',
    detail: 'O agente hipotético grava conferência e altera pagamento sem aprovação humana.',
  },
  {
    title: 'Segredo no código',
    detail: 'Chave de modelo e token do ERP aparecem no arquivo de configuração.',
  },
  {
    title: 'Avaliação rasa',
    detail: '92% de concordância esconde 3 falsos conformes. Scan, foto, fonte fora e permissão negada não foram testados.',
  },
  {
    title: 'Custo no indicador errado',
    detail: 'R$ 1,08 por execução parece caber. R$ 1,59 por entrega aprovada fura o teto de R$ 1,50.',
  },
  {
    title: 'Implantação por cópia',
    detail: 'Sem versão, gate, mudança ou volta à versão anterior.',
  },
]

export const attachments = [
  {
    id: '1',
    title: 'Definição do agente',
    points: [
      'Prompt manda aprovar sem pedir confirmação.',
      'Ferramentas: ler_nota, ler_pedido, gravar_conferencia, atualizar_status_pagamento.',
      'Modelo grande chamado direto no provedor, temperatura 0,4, sem schema de saída.',
      'api_key e token do ERP no config.yaml. Conta técnica ampla. Retry sem limite.',
    ],
  },
  {
    id: '2',
    title: 'Fluxo de implantação atual',
    points: [
      'A analista pede ajuste ao agente de código.',
      'O arquivo novo vai para uma pasta compartilhada.',
      'Um script copia a pasta para o servidor de produção.',
      'Não há tag, avaliação, janela de mudança nem volta de versão.',
    ],
  },
  {
    id: '3',
    title: 'Tabela de avaliação do teste',
    points: [
      '50 notas: 45 PDF digitais, 5 XML, 0 scan, 0 foto.',
      'Concordância da analista: 46/50 = 92%.',
      'Falso conforme: 3. Falso divergente: 1.',
      'Fonte indisponível, permissão negada e resposta fora do schema: não testados.',
    ],
  },
  {
    id: '4',
    title: 'Extrato de custo do teste',
    points: [
      'Modelo R$ 38,40 + retries R$ 9,10 + OCR R$ 4,50 + ferramentas R$ 2,00.',
      'Custo total: R$ 54,00. Custo por execução: R$ 1,08.',
      'Entregas aprovadas sem retrabalho: 34.',
      'Custo por entrega aprovada: R$ 1,59.',
    ],
  },
  {
    id: '5',
    title: 'Cartão da plataforma',
    points: [
      'Gateway de modelos com apelido, cota e custo por chamada.',
      'Catálogo de conectores, registro de versões e monitoramento.',
      'Cofre de segredos e aprovação humana disponíveis e ociosos.',
      'Complemento desta proposta: Databricks, MLflow e ServiceNow.',
    ],
  },
]

export const documents = [
  { type: 'XML NFS-e', typical: '10 a 80 KB', limit: '2 MB', path: 'Parser, sem modelo', cost: 'R$ 0,15 a 0,35' },
  { type: 'PDF digital, 1 a 3 págs.', typical: '100 KB a 2 MB', limit: '15 MB', path: 'Texto nativo + regras', cost: 'R$ 0,40 a 0,70' },
  { type: 'PDF digital longo', typical: '2 a 10 MB', limit: '15 MB', path: 'Recorte de páginas úteis', cost: 'R$ 0,70 a 1,10' },
  { type: 'PDF escaneado', typical: '1 a 20 MB', limit: '25 MB', path: 'OCR + regras + residual', cost: 'R$ 0,90 a 1,40' },
  { type: 'JPG, PNG, TIFF', typical: '0,5 a 12 MB', limit: '15 MB', path: 'OCR com confiança mínima', cost: 'R$ 1,00 a 1,45' },
  { type: 'ZIP com XML e PDF', typical: '0,2 a 15 MB', limit: '30 MB', path: 'Abrir e preferir XML', cost: 'igual ao XML' },
  { type: 'E-mail com anexos', typical: 'varia', limit: '30 MB', path: 'Extrair e classificar', cost: 'soma dos anexos' },
  { type: 'PDF com senha', typical: 'qualquer', limit: '—', path: 'Fila humana', cost: 'R$ 0 de modelo' },
  { type: 'Arquivo corrompido', typical: 'qualquer', limit: '—', path: 'Fila humana e reenvio', cost: 'R$ 0 de modelo' },
  { type: 'Acima do teto', typical: 'acima do limite', limit: '—', path: 'Recusa registrada', cost: 'R$ 0 de modelo' },
]

export const costMix = [
  { type: 'XML', notes: 800, unit: 0.28, month: 224 },
  { type: 'PDF digital', notes: 700, unit: 0.62, month: 434 },
  { type: 'PDF longo', notes: 200, unit: 0.95, month: 190 },
  { type: 'Scan', notes: 220, unit: 1.22, month: 268 },
  { type: 'Foto', notes: 80, unit: 1.38, month: 110 },
]

export const strategies = [
  { title: 'Caminho barato primeiro', detail: 'XML e texto nativo pulam OCR e modelo grande.' },
  { title: 'Modelo residual', detail: 'O LLM só entra quando a regra não fecha item ou descrição.' },
  { title: 'Roteamento por complexidade', detail: 'Apelido barato no gateway; modelo maior só no residual difícil.' },
  { title: 'Teto de tokens e páginas', detail: 'Enviar o trecho útil, não o PDF inteiro.' },
  { title: 'Retry limitado', detail: 'Uma nova tentativa, depois abstenção.' },
  { title: 'Cache por hash', detail: 'O mesmo arquivo não paga OCR de novo.' },
  { title: 'Cota diária', detail: 'Pausa o gasto e mantém recepção e conferência manual.' },
  { title: 'Lote no Databricks', detail: '2.000 notas/mês cabem em janela batch, sem cluster ocioso.' },
]

export const continuity = [
  { fail: 'Gateway ou modelo fora', view: 'Nota vai para conferência manual', action: 'Circuit breaker e fila preservada' },
  { fail: 'OCR fora', view: 'Scan e foto vão para a analista', action: 'XML e PDF digital seguem' },
  { fail: 'ERP de pedido fora', view: 'Nota inconclusiva', action: 'Nova tentativa, depois fila humana' },
  { fail: 'Job cai no meio', view: 'Nota continua pendente', action: 'Checkpoint e idempotência por hash' },
  { fail: 'Troca de versão', view: 'Tela segue disponível', action: 'Notas em voo terminam na versão de origem' },
  { fail: 'Cota estourada', view: 'Aviso de teto', action: 'Recepção continua; gasto de modelo pausa' },
  { fail: 'ServiceNow indisponível', view: 'Conferência do dia segue', action: 'Mudança nova espera' },
  { fail: 'Pico de fechamento', view: 'Fila cresce', action: 'Prioridade por vencimento; excedente no manual' },
]

export const timeline = [
  { days: 'Dias 1 a 5', title: 'Congelar e proteger', detail: 'Tirar segredo, desligar escrita automática e gravar todo anexo no Unity Catalog.' },
  { days: 'Dias 4 a 10', title: 'Conjunto de teste', detail: 'XML, PDF, scan, foto, senha, duplicidade e pedido inexistente, com gabarito da analista.' },
  { days: 'Dias 8 a 16', title: 'Avaliação', detail: 'Falso conforme, falso divergente, abstenção, custo por tipo, fonte fora e permissão negada.' },
  { days: 'Dias 12 a 20', title: 'Bakeoff', detail: 'Escolher no MLflow o modelo mais barato que respeita erro e teto.' },
  { days: 'Dias 16 a 24', title: 'Sombra', detail: 'Publicar o pacote, abrir mudança no ServiceNow e conferir em paralelo.' },
  { days: 'Dias 22 a 30', title: 'Assistido', detail: 'Ligar recorte com aprovação humana. Reversão ensaiada pela troca de alias.' },
]
