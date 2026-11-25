# Destrava — regras do projeto

- **Front-end only**: sem backend próprio. Qualquer persistência é local (localStorage/IndexedDB). Não introduzir servidor, API própria ou banco de dados.
- **PWA**: o app deve se manter instalável (manifest + service worker via `vite-plugin-pwa`) e funcionar offline. Alterações no manifest, ícones ou estratégia de cache devem preservar isso.
- **Mobile-first**: estilos e layout são pensados primeiro para telas pequenas (toque, portrait, viewport curto) e depois adaptados para telas maiores. Evitar componentes que dependam de mouse/hover como única interação.

Ver `docs/destrava-doc.md` para o conceito completo do produto.

## Stack e estrutura

React 19 + Vite (JSX, sem TypeScript), CSS puro em `src/styles.css` (sem Tailwind), animações em CSS.
Fontes embutidas via `@fontsource` (precache do PWA → offline desde a 1ª abertura).

```
src/
  App.jsx               # navegação por estado (home | names | game | end | rules), config e nomes no localStorage
  theme.js              # cores dos temas (pastel + texto), especiais, config padrão
  data/cards.js         # banco de cartas (fonte: docs/destrava-doc.md §6)
  lib/deck.js           # monta o monte (filtro, ritmo N1→N2→N3, sem repetir) e define de quem é a vez
  lib/storage.js        # localStorage à prova de erro
  hooks/useWakeLock.js  # tela acesa durante a partida
  components/           # Card (frente/verso), SettingsSheet (folha de ajustes), FaiscaModal, Switch/Segmented, Icons
  screens/              # Home, Names, Game, End, Rules
```

## Decisões de design e UX (não desfazer sem combinar)

- **Clima Date x Roda** escolhido na Home. Ele troca a "skin" (`.skin-date` / `.skin-roda`): fundo, verso da carta e cor de destaque.
  - Date: fundo vinho apagado, destaque rosé `#F2A0A8`.
  - Roda: grafite neutro, destaque âmbar `#F5B841`.
- **Cartas pastel por tema**, com texto escuro do mesmo tom (contraste ≥ 6:1). Cores em `theme.js`.
- **Só 3 fontes**: Bricolage Grotesque (títulos), DM Sans (interface), Caveat (só a pergunta).
- **Fluxo curto**: Home → (Roda: tela de nomes) → Jogo. Ajustes abrem como **folha por cima do jogo**; fechar volta pra mesma carta. "Como funciona" é só um link na Home.
- **Jogo**:
  - Toque na carta: o cadeado abre e a carta vira.
  - **Mãozinha animada só na 1ª carta de cada partida.**
  - Swipe pro lado = próxima. Tem botão de voltar carta (devolve o pulo).
  - "Quem responde" fica centralizado acima da carta e encolhe quando ela vira.
- **Pulos por pessoa**: Date alterna "Sua vez" / "Vez do seu date", e cada um tem seus pulos. Roda exige nomes (mín. 2) e conta por pessoa.
- **Um celular só**, passado de mão em mão. Nada de multiplayer/lobby.
- **Especiais**: etiqueta leve na carta. "Vira o jogo" também mostra "depois devolve pra …" no topo.
- Faísca (+16) só entra com confirmação no modal e nunca pelo "Mistura tudo".
- Sem compartilhar/story.

## Comandos

```bash
npm run dev      # expõe na rede local (abre no celular pelo IP "Network")
npm run lint
npm run build && npm run preview
```
