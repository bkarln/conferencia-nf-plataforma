const COOKIE = 'nf_access'
const ACTION = 'site-access'
const MAX_AGE = 60 * 60 * 12

const PUBLIC_PATHS = new Set(['/favicon.svg', '/logos/sabesp.png', '/logos/vybrant.png'])

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const nonce = crypto.randomUUID()

    if (request.method === 'POST' && url.pathname === '/api/verify') {
      return withHeaders(await verifyTurnstile(request, env, url), nonce)
    }

    if (PUBLIC_PATHS.has(url.pathname)) {
      return withHeaders(await env.ASSETS.fetch(request), nonce)
    }

    const allowed = await hasValidSession(request, env)
    if (!allowed) {
      if (url.pathname.startsWith('/assets/')) {
        return withHeaders(new Response('forbidden', { status: 403 }), nonce)
      }
      return withHeaders(gateResponse(env, url, nonce), nonce)
    }

    return withHeaders(await env.ASSETS.fetch(request), nonce)
  },
}

async function verifyTurnstile(request, env, url) {
  const expectedHostnames = hostnameSet(env.TURNSTILE_HOSTNAMES)
  if (!env.TURNSTILE_SECRET || expectedHostnames.size === 0) {
    return json({ ok: false }, 403)
  }

  let token = ''
  let next = '/'
  try {
    const body = await request.json()
    token = typeof body?.token === 'string' ? body.token : ''
    next = safeNext(body?.next)
  } catch {
    return json({ ok: false }, 403)
  }

  if (!token || token.length > 2048) {
    return json({ ok: false }, 403)
  }

  let result
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET,
        response: token,
        remoteip: request.headers.get('CF-Connecting-IP') ?? '',
      }),
    })
    if (!response.ok) throw new Error('siteverify')
    result = await response.json()
  } catch {
    return json({ ok: false }, 403)
  }

  if (!result.success || result.action !== ACTION || !expectedHostnames.has(result.hostname)) {
    return json({ ok: false }, 403)
  }

  const cookie = await issueCookie(env.TURNSTILE_SECRET, url.protocol === 'https:')
  return json({ ok: true, next }, 200, { 'Set-Cookie': cookie })
}

function gateResponse(env, url, nonce) {
  const sitekey = env.TURNSTILE_SITEKEY || ''
  const next = safeNext(url.pathname + url.search)
  const html = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Acesso | Conferência de NF</title>
    <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
    <style>
      :root { color-scheme: light; }
      body { margin: 0; min-height: 100vh; font-family: ui-sans-serif, system-ui, sans-serif; background: #f4f7fa; color: #16324a; }
      main { max-width: 560px; margin: 0 auto; padding: 32px 20px; }
      .brand { display: flex; align-items: center; justify-content: center; gap: 12px; background: transparent; padding: 8px 0; }
      .brand img { display: block; height: 42px; width: auto; }
      .brand img.sabesp { height: 56px; }
      .brand span { color: #7b8b99; font-size: 1.25rem; }
      h1 { font-size: 1.7rem; margin: 28px 0 8px; }
      p { line-height: 1.5; color: #3d5568; }
      .card { background: white; border: 1px solid #d7e1ea; border-radius: 18px; padding: 20px; margin-top: 20px; }
      button { margin-top: 16px; width: 100%; border: 0; border-radius: 12px; background: #0f3d5e; color: white; padding: 12px 16px; font-size: 1rem; }
      button:disabled { opacity: .55; }
      .error { color: #9b2c2c; min-height: 1.2em; }
    </style>
  </head>
  <body>
    <main>
      <div class="brand">
        <img src="/logos/vybrant.png" alt="Vybrant" />
        <span aria-hidden="true">|</span>
        <img class="sabesp" src="/logos/sabesp.png" alt="Sabesp" />
      </div>
      <h1>Confirme que você é uma pessoa</h1>
      <p>Este link apresenta o desafio da Vybrant para a vaga de Especialista em Plataforma de IA da Sabesp. O acesso pede a verificação Turnstile da Cloudflare.</p>
      <div class="card">
        <div class="cf-turnstile" data-sitekey="${escapeHtml(sitekey)}" data-action="${ACTION}" data-theme="light"></div>
        <button id="enter" type="button" disabled>Entrar na apresentação</button>
        <p class="error" id="error"></p>
      </div>
    </main>
    <script nonce="${nonce}">
      const next = ${JSON.stringify(next)};
      const button = document.getElementById('enter');
      const error = document.getElementById('error');
      let verifying = false;
      const timer = setInterval(() => {
        if (verifying) return;
        const token = document.querySelector('[name="cf-turnstile-response"]')?.value;
        button.disabled = !token;
      }, 300);
      button.addEventListener('click', async () => {
        const token = document.querySelector('[name="cf-turnstile-response"]')?.value;
        if (!token || verifying) return;
        verifying = true;
        button.disabled = true;
        error.textContent = '';
        try {
          const response = await fetch('/api/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token, next }),
          });
          const data = await response.json();
          if (!response.ok || !data.ok) throw new Error('verify');
          clearInterval(timer);
          location.replace(data.next || '/');
        } catch {
          verifying = false;
          error.textContent = 'Não foi possível validar o acesso. Tente de novo.';
          if (window.turnstile) window.turnstile.reset();
          button.disabled = true;
        }
      });
    </script>
  </body>
</html>`

  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}

async function hasValidSession(request, env) {
  if (!env.TURNSTILE_SECRET) return false
  const cookie = readCookie(request.headers.get('Cookie') || '', COOKIE)
  if (!cookie) return false
  const [exp, signature] = cookie.split('.')
  if (!exp || !signature || Number(exp) < Date.now() / 1000) return false
  const expected = await sign(env.TURNSTILE_SECRET, exp)
  return timingSafeEqual(signature, expected)
}

async function issueCookie(secret, secure) {
  const exp = String(Math.floor(Date.now() / 1000) + MAX_AGE)
  const signature = await sign(secret, exp)
  const parts = [
    `${COOKIE}=${exp}.${signature}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${MAX_AGE}`,
  ]
  if (secure) parts.push('Secure')
  return parts.join('; ')
}

async function sign(secret, value) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value))
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

function timingSafeEqual(left, right) {
  if (left.length !== right.length) return false
  let diff = 0
  for (let i = 0; i < left.length; i += 1) diff |= left.charCodeAt(i) ^ right.charCodeAt(i)
  return diff === 0
}

function readCookie(header, name) {
  return header
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`))
    ?.slice(name.length + 1)
}

function hostnameSet(value) {
  return new Set(
    String(value || '')
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean),
  )
}

function safeNext(value) {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')) return '/'
  return value
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function json(body, status, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  })
}

function withHeaders(response, nonce) {
  const headers = new Headers(response.headers)
  headers.set('X-Content-Type-Options', 'nosniff')
  headers.set('X-Frame-Options', 'DENY')
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  headers.set('Cross-Origin-Opener-Policy', 'same-origin')
  headers.set(
    'Content-Security-Policy',
    `default-src 'self'; script-src 'self' 'nonce-${nonce}' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://challenges.cloudflare.com; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`,
  )
  if (!headers.has('Cache-Control') && response.headers.get('Content-Type')?.includes('text/html')) {
    headers.set('Cache-Control', 'no-store')
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers })
}
