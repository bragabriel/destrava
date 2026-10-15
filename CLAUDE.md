# Destrava — regras do projeto

- **Front-end only**: sem backend próprio. Qualquer persistência é local (localStorage/IndexedDB). Não introduzir servidor, API própria ou banco de dados.
- **PWA**: o app deve se manter instalável (manifest + service worker via `vite-plugin-pwa`) e funcionar offline. Alterações no manifest, ícones ou estratégia de cache devem preservar isso.
- **Mobile-first**: estilos e layout são pensados primeiro para telas pequenas (toque, portrait, viewport curto) e depois adaptados para telas maiores. Evitar componentes que dependam de mouse/hover como única interação.

Ver `docs/destrava-doc.md` para o conceito completo do produto.
