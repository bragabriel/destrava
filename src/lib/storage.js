// localStorage pode falhar (aba anônima, cota, bloqueio). Nunca deixa o app quebrar por isso.
const PREFIX = 'destrava:'

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw == null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // sem persistência, segue o jogo
  }
}
