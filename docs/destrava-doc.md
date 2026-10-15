# Destrava 🃏

> **Vira a carta, solta o papo.**

Jogo web de cartas com perguntas para destravar conversas em dates, encontros e rodas de amigos. Mobile first, front-end only, instalável como PWA.

---

## 1. Ideia

A pessoa toca no monte, uma carta vira e mostra uma pergunta. Quem tirou responde, ou faz a pergunta para o parceiro ou para alguém da roda. O objetivo não é ganhar: é **trazer assunto, quebrar o gelo e conhecer melhor quem está na sua frente**.

- **Público:** casais (dates, primeiro encontro, relacionamento) e grupos de amigos
- **Sem vencedor, sem pontuação:** a conversa é o objetivo
- **Funciona offline:** ideal pra bar, restaurante, viagem

---

## 2. Nome e slogans

**Nome:** Destrava

| Slogan | Onde usar |
|---|---|
| **Vira a carta, solta o papo.** | Slogan principal: splash, tela inicial, bio das redes |
| **Puxa uma carta. O resto acontece sozinho.** | Tela de jogo, acima do monte de cartas |
| **O silêncio constrangedor acaba aqui.** | Divulgação: hook de Reels/TikTok, legendas |
| **Destrava: use apenas para momentos que valem a pena.** | Verso das cartas e rodapé da tela de regras |

---

## 3. Fluxo do jogo

### 3.1 Personalização (antes de começar)

1. **Modo**
   - **Casal:** perguntas no "você / a gente", alternando quem responde
   - **Roda:** perguntas para grupos, com indicação de quem responde
2. **Temas:** multi-seleção em chips coloridos (já na cor do rodapé de cada tema)
3. **Quem responde** (somente modo Roda)
   - Quem tirou a carta
   - Escolha alguém
   - Todo mundo
   - Aleatório
4. **Ritmo:** "Subir intensidade aos poucos" (on/off)
5. **Pulos por pessoa:** 0 · 2 · 3 · ∞
6. **Tela rápida de regras** (pulável) → **Começar**

A última configuração fica salva no `localStorage` pra reabrir o jogo já pronto.

### 3.2 Loop principal

1. Toca no monte → carta vira com animação
2. Lê em voz alta e responde (ou faz a pergunta para outra pessoa)
3. **Próxima** → volta pro monte
4. **Pular** → consome um pulo da pessoa

### 3.3 Intensidade

Cada carta tem um nível:

| Nível | Descrição |
|---|---|
| **N1** | Leve, quebra-gelo |
| **N2** | Pessoal |
| **N3** | Íntimo / profundo |

Com o **Ritmo** ligado, o jogo começa no N1 e vai liberando N2 e N3 conforme as cartas são tiradas. A conversa esquenta naturalmente, sem cair numa pergunta pesada logo de cara.

### 3.4 Cartas especiais

Aparecem com pouca frequência, para quebrar o ritmo:

- **Vira o jogo:** quem respondeu faz a mesma pergunta de volta
- **Todo mundo responde**
- **Mini-desafio:** ex.: "mostre a última foto da sua galeria"

---

## 4. Regras

1. Puxa uma carta, lê em voz alta e responde com sinceridade.
2. Cada pessoa tem um número de **pulos** por partida. Pulou, não precisa explicar.
3. As cartas **não se repetem** na mesma sessão.
4. Não tem pontuação nem vencedor: **o objetivo é a conversa**.
5. O que é dito no jogo, fica no jogo.
6. O tema **Faísca (+16)** só entra se for ativado manualmente.

---

## 5. Temas

| Código | Tema | Cor | Hex | Vibe |
|---|---|---|---|---|
| A | 🟠 **Aconchego** | Laranja terroso | `#E07A3F` | Memórias, afeto, conforto |
| V | 🔵 **Viagens & Lugares** | Azul | `#2F7FC1` | Lugares, aventuras, destinos |
| S | 🟣 **Sonhos & Futuro** | Roxo | `#7B4FC9` | Planos, desejos, imaginação |
| G | 🟡 **Gostos & Manias** | Mostarda | `#C8901A` | Leve, divertido, quebra-gelo |
| P | 🟢 **Profundo** | Verde | `#2E8B6E` | Valores, medos, reflexões |
| F | 🔴 **Faísca (+16)** | Vermelho | `#D6334A` | Flerte, picante leve, sem ser explícito |

**Regras do tema Faísca:**
- Aviso de "+16" ao ativar
- Nunca entra no modo "mistura tudo" automaticamente

---

## 6. Perguntas

**Legenda:** `(N1–N3)` nível · `[C]` só casal · `[R]` só roda · sem marca = serve pros dois

### Princípios de escrita

- Tom **natural e falado**, como alguém perguntaria de verdade num date
- Variar os começos ("Qual", "Como", "Me conta", "Me diz", "Fala"…), sem eliminar os diretos
- **Nada de pergunta de sim/não**: a pessoa não pode escapar com um "não"
- Sem expressões forçadas

### 🟠 Aconchego
- A1. Qual cheiro te leva direto pra infância? (N1)
- A2. Me diz uma comida que tem gosto de casa pra você. (N1)
- A3. Como seria seu domingo perfeito? (N1)
- A4. Qual foi o presente mais especial que você já ganhou? (N1)
- A5. Que gesto pequeno faz você se sentir cuidado(a)? (N2)
- A6. Qual elogio você recebeu e nunca esqueceu? (N2)
- A7. Quando o dia tá ruim, que lembrança você gosta de revisitar? (N2)
- A8. Quem te acolheu numa fase difícil? (N2)
- A9. Que frase você gostaria de ouvir mais vezes? (N3)
- A10. [C] Se desse pra guardar um momento nosso num potinho, qual seria? (N3)

### 🔵 Viagens & Lugares
- V1. Passagem só de ida pra amanhã: pra onde você iria? (N1)
- V2. Praia, montanha ou cidade grande? Por quê? (N1)
- V3. Qual viagem deu tudo errado e hoje virou história boa? (N1)
- V4. Você é de roteiro planejado ou de sair andando sem rumo? (N1)
- V5. Qual comida de viagem você ainda pensa até hoje? (N1)
- V6. Me conta de um lugar que você visitou e pensou "eu moraria aqui". (N2)
- V7. Pra onde você levaria alguém que acabou de chegar na sua cidade? (N2)
- V8. Qual viagem da infância mais ficou na memória? (N2)
- V9. [C] Se a gente tivesse 7 dias e dinheiro sem limite, pra onde iríamos? (N2)
- V10. Qual lugar você tem medo de nunca conhecer? (N2)

### 🟣 Sonhos & Futuro
- S1. Se dinheiro não fosse problema, você trabalharia com o quê? (N1)
- S2. Qual habilidade você queria dominar um dia? (N1)
- S3. Se você escrevesse um livro, seria sobre o quê? (N1)
- S4. Como você imagina um dia comum seu daqui a 10 anos? (N2)
- S5. O que a criança que você foi acharia da sua vida hoje? (N2)
- S6. Que loucura você faria se tivesse certeza de que daria certo? (N2)
- S7. Qual conquista você já sabe exatamente como vai comemorar? (N2)
- S8. Me conta de um sonho que você deixou de lado, mas que ainda volta na cabeça às vezes. (N3)
- S9. Como você gostaria de ser lembrado(a)? (N3)
- S10. Me conta um sonho que você nunca contou pra ninguém. (N3)

### 🟡 Gostos & Manias
- G1. Qual mania sua as pessoas acham estranha? (N1)
- G2. Fala uma comida que todo mundo ama e você não consegue nem ver na frente. (N1)
- G3. Qual música você ouve escondido? (N1)
- G4. Qual filme ou série você já reviu mais vezes do que admite? (N1)
- G5. O que você nunca sai de casa sem? (N1)
- G6. Qual sua cor favorita hoje, e ela sempre foi essa? (N1)
- G7. Se sua semana fosse um emoji, qual seria? (N1)
- G8. De quem é o show que você iria até sozinho(a)? (N1)
- G9. Qual é o seu pedido de sempre? (N1)
- G10. Qual opinião impopular você defende sem medo? (N2)

### 🟢 Profundo
- P1. Qual medo bobo você ainda não superou? (N1)
- P2. Em que você acreditava antes e hoje pensa completamente diferente? (N2)
- P3. Do que você se orgulha, mas quase nunca comenta? (N2)
- P4. Que conselho você daria pro você de 5 anos atrás? (N2)
- P5. Em que momentos você se sente mais você? (N2)
- P6. Qual valor é inegociável pra você? (N2)
- P7. Qual foi a decisão mais difícil que você já tomou? (N3)
- P8. Quando você está mal, o que gostaria de ouvir, mas quase nunca pede? (N3)
- P9. Qual fim de ciclo mais mudou quem você é? (N3)
- P10. O que te faz sentir sozinho(a) mesmo cercado(a) de gente? (N3)

### 🔴 Faísca (+16)
- F1. O que numa pessoa chama sua atenção logo de cara? (N1)
- F2. Qual foi a pior cantada que você já deu ou recebeu? (N1)
- F3. Quem foi seu primeiro crush famoso? (N1)
- F4. Me conta do maior mico que você já pagou tentando impressionar alguém. (N1)
- F5. Como seria um date perfeito pra você? (N1)
- F6. Qual música te deixa no clima na hora? (N2)
- F7. Qual foi o beijo mais marcante da sua vida? (N2)
- F8. [C] O que eu faço que te deixa sem graça, no bom sentido? (N3)
- F9. [R] Se tivesse que chamar alguém dessa roda pra um date, quem seria? (N3)
- F10. [R] Quem aqui tem mais chance de mandar mensagem pro ex hoje? (N3)

---

## 7. Layout e identidade visual

### 7.1 Carta: frente

```
┌───────────────────────────┐
│  ┌─────────────────────┐  │
│  │      DESTRAVA       │  │  ← topo: marca pequena, cor do tema
│  │                     │  │
│  │   QUAL CHEIRO TE    │  │
│  │   LEVA DIRETO PRA   │  │  ← pergunta: grande, centralizada,
│  │     INFÂNCIA?       │  │    fonte manuscrita, cor do tema
│  │                     │  │
│  ├─────────────────────┤  │
│  │ ACONCHEGO · NÍVEL 1 │  │  ← rodapé: faixa sólida na cor do
│  └─────────────────────┘  │    tema, texto branco em caixa alta
└───────────────────────────┘
```

- **Formato:** retângulo vertical (proporção ~2:3), cantos arredondados
- **Fundo:** off-white quente `#FBF6F1`
- **Moldura:** linha fina na cor do tema, recuada da borda, cantos arredondados
- **Estilo:** minimalista, muito respiro, sensação de objeto físico (sombra suave)

### 7.2 Carta: verso (monte)

- Fundo na cor da marca `#1F1A2E`
- "DESTRAVA" centralizado
- Rodapé: *"use apenas para momentos que valem a pena."*

### 7.3 Tipografia (Google Fonts)

| Papel | Fonte | Alternativas |
|---|---|---|
| Marca / logo | **Bricolage Grotesque** (800) | Rubik, Syne |
| Pergunta da carta | **Caveat** (700) | Gochi Hand, Patrick Hand |
| Rodapé da carta | **Archivo** (700, caixa alta) | Bebas Neue, Oswald |
| Interface (botões, setup, regras) | **DM Sans** | Inter, Nunito |
| Detalhes cursivos (complementos) | **Shadows Into Light** | Reenie Beanie, Kalam |

> Fonte e paleta próprias garantem identidade do Destrava e evitam ficar parecido com jogos físicos de referência.

### 7.4 Telas

1. **Splash / Home:** logo + "Vira a carta, solta o papo." + botão **Jogar**
2. **Setup:** modo → temas → quem responde → ritmo → pulos
3. **Regras:** resumo curto, pulável
4. **Jogo:** monte de cartas, carta virada, botões **Próxima** e **Pular**, contador de pulos
5. **Fim de sessão:** quando acabarem as cartas → "Jogar de novo" / "Mudar temas"

### 7.5 Animações

- Flip 3D da carta ao tocar no monte
- Carta "sai" do monte com leve rotação
- Swipe para próxima carta (opcional)

---

## 8. Stack

Front-end only, sem backend.

| Item | Escolha | Por quê |
|---|---|---|
| Framework | **React + Vite + TypeScript** | Build estático, rápido, tipagem do domínio |
| PWA | **vite-plugin-pwa** | Instalável e offline |
| Animações | **Framer Motion** | Flip e transições fluidas |
| Estilo | **Tailwind CSS** | Iteração rápida |
| Estado | `useState` / `useReducer` | Suficiente; Zustand só se crescer |
| Dados | `cards.json` local | Sem backend |
| Persistência | `localStorage` | Última configuração e progresso da sessão |
| Deploy | Vercel / Netlify / GitHub Pages | Grátis para site estático |

### 8.1 Modelo de dados

```ts
type Tema = 'aconchego' | 'viagens' | 'sonhos' | 'gostos' | 'profundo' | 'faisca';
type Nivel = 1 | 2 | 3;
type Modo = 'casal' | 'roda';
type Especial = 'vira-o-jogo' | 'todos' | 'desafio';

type Card = {
  id: string;          // ex.: "A1", "F10"
  tema: Tema;
  nivel: Nivel;
  modos: Modo[];
  texto: string;
  especial?: Especial;
};

type Config = {
  modo: Modo;
  temas: Tema[];
  quemResponde?: 'quem-tirou' | 'escolha' | 'todos' | 'aleatorio';
  ritmo: boolean;
  pulos: 0 | 2 | 3 | 'infinito';
};
```

### 8.2 Estrutura de pastas (sugestão)

```
src/
  data/cards.json
  types/index.ts
  components/
    Card.tsx
    Deck.tsx
    ThemeChip.tsx
  screens/
    Home.tsx
    Setup.tsx
    Rules.tsx
    Game.tsx
    End.tsx
  hooks/useDeck.ts      // embaralhar, filtrar, ritmo, não repetir
  theme/colors.ts
```

---

## 9. Próximos passos

- [ ] Checar domínio (.com.br / .app), @ no Instagram/TikTok e marca no INPI
- [ ] Mockup visual da carta (frente e verso)
- [ ] Ampliar perguntas por tema e criar as cartas especiais
- [ ] Setup do projeto (React + Vite + PWA)
- [ ] Protótipo: tela de setup + flip da carta
