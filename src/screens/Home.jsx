import { HeartIcon, LockIcon, LockOpenIcon, PeopleIcon } from '../components/Icons.jsx'

const MODES = [
  { id: 'date', label: 'Date', desc: 'só vocês dois', Icon: HeartIcon },
  { id: 'roda', label: 'Roda', desc: 'pra galera toda', Icon: PeopleIcon },
]

export function Home({ modo, onModo, onPlay, onRules }) {
  return (
    <main className="screen home">
      <div className="top-spacer" />
      <header className="brand">
        <LockOpenIcon size={34} className="accent" />
        <h1>Destrava</h1>
        <p className="slogan">Vira a carta, solta o papo.</p>
      </header>

      <div className="home-deck" aria-hidden="true">
        <div className="float">
          <span className="mini-card" style={{ background: '#F8D3B8', '--r': '-16deg', '--x': '-44px', '--y': '10px' }} />
          <span className="mini-card" style={{ background: '#E1D6F5', '--r': '14deg', '--x': '44px', '--y': '8px' }} />
          <span className="mini-card mini-back" style={{ '--r': '-3deg', '--x': '0px', '--y': '0px' }}>
            <span className="mini-lock">
              <LockIcon size={22} />
            </span>
            DESTRAVA
          </span>
        </div>
      </div>

      <h2 className="eyebrow">Qual é o clima hoje?</h2>
      <div className="mode-grid">
        {MODES.map(({ id, label, desc, Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={modo === id}
            className={`mode-card mode-${id}${modo === id ? ' is-on' : ''}`}
            onClick={() => onModo(id)}
          >
            <Icon size={22} />
            <span className="mode-label">{label}</span>
            <span className="mode-desc">{desc}</span>
          </button>
        ))}
      </div>

      <button type="button" className="btn btn-primary" onClick={onPlay}>
        Jogar
      </button>
      <button type="button" className="btn-link" onClick={onRules}>
        Como funciona?
      </button>
    </main>
  )
}
