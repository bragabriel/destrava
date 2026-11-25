import { useEffect, useMemo, useRef, useState } from 'react'
import { CardBack, CardFront } from '../components/Card.jsx'
import { BackIcon, HandIcon, HeartIcon, PeopleIcon, SlidersIcon, SwapIcon, UndoIcon } from '../components/Icons.jsx'
import { SettingsSheet } from '../components/SettingsSheet.jsx'
import { useWakeLock } from '../hooks/useWakeLock.js'
import { assignTurns, buildDeck } from '../lib/deck.js'
import { AVATARS } from '../theme.js'

const UNLOCK_MS = 300
const OUT_MS = 340
const SWIPE_PX = 60

function skipLimit(pulos) {
  if (pulos === 'inf') return Infinity
  return Number(pulos)
}

export function Game({ config, names, onConfigChange, onEnd, onExit }) {
  const [deck, setDeck] = useState(() => buildDeck(config))
  const [turns, setTurns] = useState(() => assignTurns(deck.length, config, names))
  const [idx, setIdx] = useState(0)
  const [phase, setPhase] = useState('back') // back | unlock | front | out
  const [exitDir, setExitDir] = useState('left')
  const [instant, setInstant] = useState(false)
  const [used, setUsed] = useState({}) // pulos usados por pessoa
  const [history, setHistory] = useState([]) // pra voltar carta (e devolver o pulo)
  const [taught, setTaught] = useState(false) // mãozinha só na 1ª carta da partida
  const [swiped, setSwiped] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const timer = useRef(null)
  const startX = useRef(null)

  useWakeLock(true)
  useEffect(() => () => clearTimeout(timer.current), [])

  // Ajustes mudaram no meio da partida: refaz só o que ainda não saiu do monte.
  const deckKey = `${config.temas.join(',')}|${config.faisca}|${config.ritmo}|${config.ordem}`
  const firstRun = useRef(true)
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false
      return
    }
    const kept = deck.slice(0, idx + 1)
    const rest = buildDeck(config, new Set(kept.map((c) => c.id)))
    const keptTurns = turns.slice(0, idx + 1)
    setDeck([...kept, ...rest])
    setTurns([...keptTurns, ...assignTurns(rest.length, config, names, idx + 1, keptTurns[idx])])
    // Só reage a mudanças de ajustes (deckKey); o resto é lido no momento da mudança.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckKey])

  const card = deck[idx]
  const who = turns[idx]
  const isRoda = config.modo === 'roda'
  const flipped = phase === 'front'
  const isLast = idx >= deck.length - 1
  const limit = skipLimit(config.pulos)
  const skipsLeft = limit - (used[who] ?? 0)

  const turn = useMemo(() => {
    if (!card) return { text: '' }
    const todos = card.especial === 'todos'
    if (!isRoda) {
      return {
        text: todos ? 'Os dois' : who === 'voce' ? 'Sua vez' : 'Vez do seu date',
        sub: card.especial === 'vira' ? (who === 'voce' ? 'depois devolve pro seu date' : 'depois devolve pra você') : '',
      }
    }
    if (todos) return { text: 'Todo mundo' }
    const pos = names.indexOf(who)
    const prev = names[(pos - 1 + names.length) % names.length]
    return {
      text: `${who}, sua vez`,
      avatar: AVATARS[Math.max(pos, 0) % AVATARS.length],
      initial: who.charAt(0).toUpperCase(),
      sub: card.especial === 'vira' ? `depois devolve pra ${prev}` : '',
    }
  }, [card, isRoda, who, names])

  if (!card) {
    return (
      <main className="screen game-empty">
        <p className="lead">Nenhuma carta com esses ajustes.</p>
        <button type="button" className="btn btn-primary" onClick={() => setSheetOpen(true)}>
          Abrir ajustes
        </button>
        {sheetOpen && <SettingsSheet config={config} onChange={onConfigChange} onClose={() => setSheetOpen(false)} />}
      </main>
    )
  }

  const flip = () => {
    if (phase !== 'back') return
    setInstant(false)
    setTaught(true)
    setPhase('unlock')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setPhase('front'), UNLOCK_MS)
  }

  const advance = (useSkip, dir = 'left') => {
    if (phase !== 'front') return
    if (useSkip && skipsLeft <= 0) return
    if (useSkip) setUsed((u) => ({ ...u, [who]: (u[who] ?? 0) + 1 }))
    const entry = { skippedBy: useSkip ? who : null }
    setHistory((h) => [...h, entry])
    setSwiped(true)
    setExitDir(dir)
    setPhase('out')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      if (isLast) {
        const skipped = [...history, entry].filter((h) => h.skippedBy).length
        onEnd({ seen: idx + 1, skipped })
        return
      }
      setInstant(true)
      setIdx((i) => i + 1)
      setPhase('back')
    }, OUT_MS)
  }

  const undo = () => {
    if (idx === 0 || history.length === 0 || phase === 'out') return
    const last = history[history.length - 1]
    if (last.skippedBy) setUsed((u) => ({ ...u, [last.skippedBy]: u[last.skippedBy] - 1 }))
    setHistory((h) => h.slice(0, -1))
    setInstant(true)
    setIdx((i) => i - 1)
    setPhase('front')
  }

  const onPointerDown = (e) => {
    startX.current = e.clientX
  }
  const onPointerUp = (e) => {
    if (startX.current == null) return
    const dx = e.clientX - startX.current
    startX.current = null
    if (Math.abs(dx) > SWIPE_PX) advance(false, dx < 0 ? 'left' : 'right')
  }

  let hint = ''
  if (!flipped && phase !== 'out' && idx === 0) hint = 'Toca na carta pra destravar'
  else if (flipped && !swiped) hint = 'Arrasta pro lado pra próxima'

  const flipperClass = [
    'flipper',
    phase === 'front' && 'is-front',
    phase === 'unlock' && 'is-unlocking',
    phase === 'out' && `is-out is-out-${exitDir}`,
    instant && phase !== 'out' && 'no-anim',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <main className={`screen game${flipped ? ' is-flipped' : ''}`}>
      <div className="topbar">
        <button type="button" className="icon-btn" aria-label="Sair do jogo" onClick={onExit}>
          <BackIcon />
        </button>
        <span className="game-status">
          <span className="mode-pill">
            {isRoda ? <PeopleIcon size={13} stroke={2.6} /> : <HeartIcon size={13} stroke={2.6} />}
            {isRoda ? 'Roda' : 'Date'}
          </span>
          {idx + 1} de {deck.length}
        </span>
        <button type="button" className="icon-btn" aria-label="Ajustes" onClick={() => setSheetOpen(true)}>
          <SlidersIcon size={22} />
        </button>
      </div>

      <section className="turn" aria-live="polite">
        <span className="turn-label">Quem responde</span>
        <div className="turn-row">
          {turn.avatar && (
            <span className="avatar avatar-lg" aria-hidden="true" style={{ background: turn.avatar.bg, color: turn.avatar.ink }}>
              {turn.initial}
            </span>
          )}
          <span className="turn-name">{turn.text}</span>
        </div>
        {flipped && turn.sub && (
          <span className="turn-sub">
            <SwapIcon size={14} stroke={2.4} />
            {turn.sub}
          </span>
        )}
      </section>

      <div className="stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
        <div className="card-wrap">
          <span className="deck-shadow one" aria-hidden="true" />
          <span className="deck-shadow two" aria-hidden="true" />
          <div className={flipperClass}>
            <CardBack unlocking={phase !== 'back'} />
            <CardFront card={card} />
          </div>
          {phase === 'back' && (
            <button type="button" className="tap-target" aria-label="Destravar carta" onClick={flip} />
          )}
          {phase === 'back' && idx === 0 && !taught && (
            <span className="hand-hint" aria-hidden="true">
              <span className="hand-ripple" />
              <HandIcon size={56} stroke={1.8} className="hand" />
            </span>
          )}
        </div>
      </div>

      <div className="flex-spacer" />
      <p className="hint">{hint}</p>

      <div className="actions">
        <button
          type="button"
          className="round-btn"
          aria-label="Voltar pra carta anterior"
          disabled={idx === 0 || history.length === 0}
          onClick={undo}
        >
          <UndoIcon size={22} />
        </button>
        {limit > 0 && (
          <button
            type="button"
            className="skip-btn"
            disabled={!flipped || skipsLeft <= 0}
            aria-label={limit === Infinity ? 'Pular' : `Pular, ${skipsLeft} pulos restantes`}
            onClick={() => advance(true)}
          >
            <span>Pular</span>
            <span className="skip-dots" aria-hidden="true">
              {limit === Infinity
                ? '∞'
                : Array.from({ length: limit }, (_, i) => <span key={i} className={i < skipsLeft ? 'on' : ''} />)}
            </span>
          </button>
        )}
        <button
          type="button"
          className="btn btn-primary next-btn"
          onClick={() => (flipped ? advance(false) : flip())}
          disabled={phase === 'out' || phase === 'unlock'}
        >
          {!flipped ? 'Destravar' : isLast ? 'Terminar' : 'Próxima'}
        </button>
      </div>

      {sheetOpen && (
        <SettingsSheet config={config} onChange={onConfigChange} onClose={() => setSheetOpen(false)} />
      )}
    </main>
  )
}
