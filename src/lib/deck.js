import { CARDS } from '../data/cards.js'

export function shuffle(list) {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Monta o monte a partir da configuração.
// Com ritmo ligado, embaralha dentro de cada nível e entrega N1 → N2 → N3,
// pra conversa esquentar aos poucos. `exclude` evita repetir cartas já vistas.
export function buildDeck(config, exclude = new Set()) {
  const temas = new Set(config.temas)
  if (config.faisca) temas.add('faisca')

  const pool = CARDS.filter(
    (card) => card.modos.includes(config.modo) && temas.has(card.tema) && !exclude.has(card.id),
  )

  if (!config.ritmo) return shuffle(pool)
  return [1, 2, 3].flatMap((nivel) => shuffle(pool.filter((card) => card.nivel === nivel)))
}

// Quem responde cada carta. Date alterna "voce"/"date"; Roda usa os nomes,
// em ordem ou no sorteio (sem repetir a mesma pessoa duas vezes seguidas).
export function assignTurns(count, config, names, startAt = 0, previous) {
  const turns = []
  let last = previous
  for (let i = startAt; i < startAt + count; i++) {
    let who
    if (config.modo === 'date') {
      who = i % 2 === 0 ? 'voce' : 'date'
    } else if (config.ordem === 'sorteio' && names.length > 1) {
      const options = names.filter((n) => n !== last)
      who = options[Math.floor(Math.random() * options.length)]
    } else {
      who = names[i % names.length]
    }
    turns.push(who)
    last = who
  }
  return turns
}
