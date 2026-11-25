import { BackIcon } from '../components/Icons.jsx'
import { AVATARS } from '../theme.js'

const RULES = [
  'Toca na carta, lê em voz alta e responde com sinceridade.',
  'Cada pessoa tem alguns pulos. Pulou, não precisa explicar.',
  'As cartas não se repetem na mesma partida.',
  'Não tem vencedor: o objetivo é a conversa.',
  'O que é dito no jogo, fica no jogo.',
]

export function Rules({ onBack }) {
  return (
    <main className="screen rules">
      <div className="topbar">
        <button type="button" className="icon-btn" aria-label="Voltar" onClick={onBack}>
          <BackIcon />
        </button>
      </div>
      <h1 className="title">Como funciona</h1>
      <p className="slogan small">são só cinco, relaxa.</p>

      <ol className="rule-list">
        {RULES.map((text, i) => (
          <li key={text}>
            <span className="rule-num" aria-hidden="true" style={{ background: AVATARS[i].bg, color: AVATARS[i].ink }}>
              {i + 1}
            </span>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <p className="muted small tip">
        Dica: arrasta a carta pro lado pra ir pra próxima, e usa o botão de voltar se pulou sem querer.
      </p>

      <div className="bottom">
        <button type="button" className="btn btn-primary" onClick={onBack}>
          Entendi
        </button>
      </div>
    </main>
  )
}
