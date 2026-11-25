import { ESPECIAIS, THEMES } from '../theme.js'
import { BoltIcon, LockIcon, LockOpenIcon, PeopleIcon, SwapIcon } from './Icons.jsx'

const SPECIAL_ICON = { vira: SwapIcon, todos: PeopleIcon, desafio: BoltIcon }

// Tamanho da pergunta em "cqw" (relativo à largura da carta), cai pra textos longos.
function questionSize(text) {
  if (text.length > 70) return 12
  if (text.length > 45) return 13.7
  return 15.8
}

export function CardBack({ unlocking }) {
  return (
    <div className="face face-back">
      <span className={`lock-ring${unlocking ? ' is-open' : ''}`}>
        {unlocking ? <LockOpenIcon size="46%" stroke={1.8} /> : <LockIcon size="46%" stroke={1.8} />}
      </span>
      <span className="back-brand">DESTRAVA</span>
      <span className="back-caption">só pra momentos que valem a pena</span>
    </div>
  )
}

export function CardFront({ card }) {
  const theme = THEMES[card.tema]
  const Icon = card.especial ? SPECIAL_ICON[card.especial] : null
  return (
    <div
      className="face face-front"
      style={{ '--card-bg': theme.bg, '--card-ink': theme.ink, '--card-tint': `${theme.ink}1F` }}
    >
      <span className="theme-pill">{theme.label}</span>
      {Icon && (
        <span className="special-pill">
          <Icon size="1.2em" stroke={2.4} />
          {ESPECIAIS[card.especial]}
        </span>
      )}
      <div className="question" style={{ '--qs': questionSize(card.texto) }}>
        <p>{card.texto}</p>
      </div>
      <div className="level" aria-label={`Nível ${card.nivel} de 3`}>
        NÍVEL {card.nivel}
        <span className="level-dots" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <span key={n} className={n <= card.nivel ? 'on' : ''} />
          ))}
        </span>
      </div>
    </div>
  )
}
