# Destrava 🃏

> Vira a carta, solta o papo.

Jogo web de cartas com perguntas para destravar conversas em dates, encontros e rodas de amigos. Mobile-first, front-end only, instalável como PWA e funciona offline.

Ver [`docs/destrava-doc.md`](docs/destrava-doc.md) para o conceito completo do produto.

## Rodando localmente

```bash
npm install
npm run dev
```

O terminal mostra dois endereços:

- **Local** (`http://localhost:5173`): abre no computador.
- **Network** (ex.: `http://192.168.0.10:5173`): abre no celular, conectado no mesmo Wi‑Fi. Use as ferramentas de dispositivo do navegador (modo celular) pra testar no computador.

## Build e teste do PWA

```bash
npm run build
npm run preview
```

O service worker só roda no build (`preview`). No celular, "Adicionar à tela inicial" instala o app. Pra instalar fora da rede local, publique o `dist/` (Vercel, Netlify ou GitHub Pages), porque o PWA exige HTTPS.

## Stack

- [React](https://react.dev) + [Vite](https://vite.dev)
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/)
- CSS puro (animações em CSS) e fontes embutidas via [Fontsource](https://fontsource.org)
