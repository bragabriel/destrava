import { useState } from 'react'
import { BackIcon, CloseIcon, PeopleIcon, PlusIcon } from '../components/Icons.jsx'
import { AVATARS } from '../theme.js'

const MAX_PEOPLE = 12

export function Names({ names, onChange, onBack, onStart }) {
  const [draft, setDraft] = useState('')
  const ready = names.length >= 2

  const add = () => {
    const name = draft.trim()
    if (!name || names.length >= MAX_PEOPLE) return
    if (names.some((n) => n.toLowerCase() === name.toLowerCase())) return
    onChange([...names, name])
    setDraft('')
  }

  return (
    <main className="screen names">
      <div className="topbar">
        <button type="button" className="icon-btn" aria-label="Voltar" onClick={onBack}>
          <BackIcon />
        </button>
        <span className="mode-pill">
          <PeopleIcon size={14} stroke={2.4} /> Roda
        </span>
        <span className="icon-spacer" />
      </div>

      <h1 className="title">Quem tá na roda?</h1>
      <p className="lead">Com os nomes, o app avisa de quem é a vez e conta os pulos de cada um.</p>

      <form
        className="name-form"
        onSubmit={(e) => {
          e.preventDefault()
          add()
        }}
      >
        <label htmlFor="nome" className="eyebrow">
          Adicionar pessoa
        </label>
        <div className="name-row">
          <input
            id="nome"
            type="text"
            autoComplete="off"
            enterKeyHint="done"
            maxLength={16}
            placeholder="Nome ou apelido"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button type="submit" className="add-btn" aria-label="Adicionar">
            <PlusIcon size={22} stroke={2.6} />
          </button>
        </div>
      </form>

      <ul className="people" aria-label="Pessoas na roda">
        {names.map((name, i) => {
          const av = AVATARS[i % AVATARS.length]
          return (
            <li key={name} className="person">
              <span className="avatar" aria-hidden="true" style={{ background: av.bg, color: av.ink }}>
                {name.charAt(0).toUpperCase()}
              </span>
              {name}
              <button
                type="button"
                className="person-remove"
                aria-label={`Tirar ${name} da roda`}
                onClick={() => onChange(names.filter((n) => n !== name))}
              >
                <CloseIcon size={14} stroke={2.6} />
              </button>
            </li>
          )
        })}
      </ul>
      {!ready && <p className="warn">Bota pelo menos 2 pessoas, né? É uma roda.</p>}

      <div className="bottom">
        <button type="button" className="btn btn-primary" disabled={!ready} onClick={onStart}>
          {ready ? `Bora, ${names.length} na roda` : 'Bora'}
        </button>
      </div>
    </main>
  )
}
