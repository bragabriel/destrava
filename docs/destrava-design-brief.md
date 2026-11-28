# Briefing de Design: Destrava

> **Vira a carta, solta o papo.**

## 1. O que é

**Destrava** é um jogo web de cartas com perguntas para destravar conversas em dates, encontros e rodas de amigos. A pessoa toca no monte, uma carta vira e mostra uma pergunta. Sem pontuação, sem vencedor: o objetivo é a conversa.

- **Plataforma:** web app, **mobile first** (PWA instalável)
- **Viewport base:** 390 × 844 (iPhone). Deve funcionar bem até 360px de largura
- **Uso real:** celular na mesa de um bar/restaurante, muitas vezes com pouca luz, passado de mão em mão
- **Público:** 18–35 anos, casais e grupos de amigos

## 2. O que preciso que você crie

1. **Carta:** frente (6 variações, uma por tema) e verso
2. **Telas do app:** Home, Setup, Regras, Jogo, Fim de sessão
3. **Modal** de aviso do tema +16
4. **Componentes:** botões, chips de tema, seletores, toggle, contador de pulos

## 3. Direção visual

- **Sensação:** objeto físico, aconchegante, íntimo, minimalista. Parece um baralho de verdade na tela
- **Muito respiro**, poucos elementos por tela
- **Contraste da carta clara sobre fundo escuro** na tela de jogo (bom pra ambiente com pouca luz)
- Toque de humor e calor humano nos textos, nada corporativo
- **Não** copiar a identidade de jogos físicos de perguntas já existentes: fonte, paleta e layout devem ser próprios do Destrava

## 4. Paleta

### Marca
| Uso | Hex |
|---|---|
| Fundo do app / verso da carta | `#1F1A2E` |
| Fundo da frente da carta | `#FBF6F1` |
| Texto principal (UI clara) | `#1F1A2E` |
| Texto sobre fundo escuro | `#FBF6F1` |

### Temas (cor da moldura, da pergunta e do rodapé da carta)
| Tema | Hex | Vibe |
|---|---|---|
| 🟠 Aconchego | `#E07A3F` | Memórias, afeto, conforto |
| 🔵 Viagens & Lugares | `#2F7FC1` | Lugares, aventuras |
| 🟣 Sonhos & Futuro | `#7B4FC9` | Planos, imaginação |
| 🟡 Gostos & Manias | `#C8901A` | Leve, divertido |
| 🟢 Profundo | `#2E8B6E` | Valores, reflexões |
| 🔴 Faísca (+16) | `#D6334A` | Flerte, picante leve |

> Se alguma cor não tiver contraste suficiente com texto branco (ex.: mostarda), ajuste o tom mantendo a família da cor.

## 5. Tipografia (Google Fonts)

| Papel | Fonte |
|---|---|
| Logo / marca | **Bricolage Grotesque** 800 |
| Pergunta da carta | **Caveat** 700 (manuscrita) |
| Rodapé da carta | **Archivo** 700, caixa alta, espaçamento largo |
| Interface (botões, setup, regras) | **DM Sans** 400/500/700 |
| Detalhes cursivos (slogans, complementos) | **Shadows Into Light** |

## 6. Carta

### Frente
```
┌───────────────────────────┐
│  ┌─────────────────────┐  │
│  │      DESTRAVA       │  │  ← marca pequena, cor do tema
│  │                     │  │
│  │   QUAL CHEIRO TE    │  │
│  │   LEVA DIRETO PRA   │  │  ← pergunta grande, centralizada,
│  │     INFÂNCIA?       │  │    Caveat, cor do tema
│  │                     │  │
│  ├─────────────────────┤  │
│  │ ACONCHEGO · NÍVEL 1 │  │  ← faixa sólida na cor do tema,
│  └─────────────────────┘  │    texto branco, Archivo
└───────────────────────────┘
```
- Proporção ~2:3, cantos arredondados, sombra suave
- Fundo `#FBF6F1`
- Moldura fina na cor do tema, recuada da borda
- A pergunta deve caber bem com 1 a 4 linhas; textos longos reduzem o tamanho da fonte
- Nível mostrado no rodapé (NÍVEL 1/2/3), opcionalmente com 1–3 pontinhos

### Verso (monte)
- Fundo `#1F1A2E`
- "DESTRAVA" centralizado (Bricolage Grotesque)
- Rodapé: *"use apenas para momentos que valem a pena."* (Shadows Into Light)
- No monte, mostrar 2–3 cartas empilhadas levemente desalinhadas

### Cartas especiais (variação visual sutil)
- **Vira o jogo:** quem respondeu faz a mesma pergunta de volta
- **Todo mundo responde**
- **Mini-desafio**
Sugestão: um selo/etiqueta pequeno no topo da carta indicando o tipo.

## 7. Telas

### 7.1 Home
- Logo **Destrava** + slogan *"Vira a carta, solta o papo."*
- Ilustração do monte de cartas (pode ter leve animação flutuando)
- Botão principal **Jogar**
- Link secundário **Como funciona**

### 7.2 Setup (personalização antes de jogar)
Pode ser uma tela única com seções ou passos (stepper). Itens:

1. **Modo:** dois cards grandes selecionáveis
   - **Casal:** "pra um date ou só vocês dois"
   - **Roda:** "pra galera"
2. **Temas:** chips multi-seleção, cada um na cor do tema, + opção "Mistura tudo" (Faísca fica fora do "Mistura tudo")
3. **Quem responde** (só aparece no modo Roda): Quem tirou · Escolha alguém · Todo mundo · Aleatório
4. **Ritmo:** toggle "Subir intensidade aos poucos"
5. **Pulos por pessoa:** seletor 0 · 2 · 3 · ∞
6. Botão **Começar**

### 7.3 Modal +16
Ao ativar o tema Faísca: aviso curto e leve ("Esse tema é +16. Bora?") com **Ativar** / **Agora não**.

### 7.4 Regras (pulável)
Tela curta, tom leve:
1. Puxa uma carta, lê em voz alta e responde com sinceridade.
2. Cada pessoa tem alguns pulos. Pulou, não precisa explicar.
3. As cartas não se repetem na mesma sessão.
4. Não tem vencedor: o objetivo é a conversa.
5. O que é dito no jogo, fica no jogo.

Botões: **Bora** · **Pular**

### 7.5 Jogo (tela principal)
- Fundo escuro `#1F1A2E`
- Texto pequeno acima do monte: *"Puxa uma carta. O resto acontece sozinho."*
- **Monte** no centro → toque vira a carta (flip 3D)
- Com a carta aberta:
  - Indicação de quem responde (modo Roda), ex.: "Todo mundo responde"
  - Botões: **Próxima** (primário) e **Pular** (secundário, mostra pulos restantes)
- Topo: botão voltar/config e contador discreto de cartas (ex.: 12/40)
- Swipe na carta também avança (opcional)

### 7.6 Fim de sessão
- Mensagem leve, ex.: "Acabaram as cartas. A conversa, não."
- Botões: **Jogar de novo** · **Mudar temas**

## 8. Interações e animações

- **Flip 3D** ao tocar no monte (~400ms)
- Carta sai do monte com leve rotação
- Chips e cards do setup com feedback de toque (scale + mudança de cor)
- Transição suave entre telas
- Áreas de toque mínimas de 44px

## 9. Conteúdo de exemplo (um por tema)

| Tema | Nível | Pergunta |
|---|---|---|
| Aconchego | 1 | Qual cheiro te leva direto pra infância? |
| Viagens & Lugares | 1 | Passagem só de ida pra amanhã: pra onde você iria? |
| Sonhos & Futuro | 2 | Que loucura você faria se tivesse certeza de que daria certo? |
| Gostos & Manias | 1 | Qual música você ouve escondido? |
| Profundo | 3 | Quando você está mal, o que gostaria de ouvir, mas quase nunca pede? |
| Faísca (+16) | 2 | Qual foi o beijo mais marcante da sua vida? |

Use também uma pergunta longa para testar o layout:
> "Me conta de um sonho que você deixou de lado, mas que ainda volta na cabeça às vezes."

## 10. Observações técnicas (pra facilitar a implementação)

- Será implementado em **React + Vite + Tailwind + Framer Motion**
- Preferir componentes reutilizáveis: `Card`, `Deck`, `ThemeChip`, `ModeCard`, `Toggle`, `Segmented`, `Button`
- Cores definidas como tokens (uma por tema + marca)
