// Tokens visuais do Destrava.
// Cartas: pastel por tema (fundo) + tom escuro do mesmo matiz (texto). Contraste >= 6:1.
// Skins: o clima (Date/Roda) muda fundo, verso da carta e cor de destaque da interface.

export const THEMES = {
  aconchego: { label: 'Aconchego', bg: '#F8D3B8', ink: '#7A3412' },
  viagens: { label: 'Viagens & Lugares', bg: '#CFE3F5', ink: '#1D4E7A' },
  sonhos: { label: 'Sonhos & Futuro', bg: '#E1D6F5', ink: '#4B2F80' },
  gostos: { label: 'Gostos & Manias', bg: '#F6E2A6', ink: '#5C4300' },
  profundo: { label: 'Profundo', bg: '#D3E6D6', ink: '#23533A' },
  faisca: { label: 'Faísca', bg: '#F9D6D5', ink: '#8E1F33' },
}

// Temas que o "Mistura tudo" liga. Faísca fica de fora por regra (+16).
export const BASE_THEMES = ['aconchego', 'viagens', 'sonhos', 'gostos', 'profundo']

export const ESPECIAIS = {
  vira: 'Vira o jogo · devolve a pergunta',
  todos: 'Todo mundo responde',
  desafio: 'Mini-desafio',
}

// Cores pastel pra avatares da Roda (rodam em ordem).
export const AVATARS = BASE_THEMES.concat('faisca').map((t) => THEMES[t])

export const DEFAULT_CONFIG = {
  modo: 'date',
  temas: [...BASE_THEMES],
  faisca: false,
  ritmo: true,
  pulos: '3', // '0' | '2' | '3' | 'inf'
  ordem: 'vez', // Roda: 'vez' (um de cada vez) | 'sorteio'
}
