# Conferência de NF de serviço

Apresentação técnica da plataforma de conferência de notas fiscais de serviço.

O site cobre decisão de produção, mapeamento da arquitetura, anexos hipotéticos do case, tipos e tamanhos de documento, custo, continuidade e operação. É a apresentação do desafio Vybrant para a vaga Sabesp.

O link publicado é `https://conferencia-nf-plataforma.karolaine-b.workers.dev`. Ele exige Cloudflare Turnstile. O Worker valida o token em `/api/verify` e só então libera a apresentação. O segredo fica em `TURNSTILE_SECRET`, fora do repositório.

## Stack

- Vue 3
- Vue Router
- Tailwind CSS
- DaisyUI
- Cloudflare Workers Static Assets

## Desenvolvimento

```sh
npm install
npm run dev
```

## Build e deploy

```sh
npm run build
npx wrangler deploy
```

Os anexos 1 a 5 do case são hipótese de trabalho. Os números oficiais do enunciado são volume, tempo manual, amostra, prazo e teto de custo.
