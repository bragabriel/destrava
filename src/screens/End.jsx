import { LockOpenIcon } from '../components/Icons.jsx'

export function End({ stats, onReplay, onHome }) {
  const { seen, skipped } = stats
  const resumo =
    skipped > 0
      ? `Vocês destravaram ${seen} ${seen === 1 ? 'carta' : 'cartas'} e pularam ${skipped}`
      : `Vocês destravaram ${seen} ${seen === 1 ? 'carta' : 'cartas'}`

  return (
    <main className="screen end">
      <div className="end-body">
        <div className="end-fan" aria-hidden="true">
          <span style={{ background: '#F8D3B8', '--r': '-22deg', '--x': '-56px', '--y': '18px' }} />
          <span style={{ background: '#CFE3F5', '--r': '-8deg', '--x': '-20px', '--y': '2px' }} />
          <span style={{ background: '#E1D6F5', '--r': '8deg', '--x': '20px', '--y': '2px' }} />
          <span style={{ background: '#F9D6D5', color: '#8E1F33', '--r': '22deg', '--x': '56px', '--y': '18px' }}>
            <LockOpenIcon size={34} stroke={1.8} />
          </span>
        </div>
        <div>
          <h1 className="title">Acabaram as cartas.</h1>
          <p className="slogan big">A conversa, não.</p>
        </div>
        <p className="end-stats">{resumo}</p>
      </div>
      <div className="bottom">
        <button type="button" className="btn btn-primary" onClick={onReplay}>
          Jogar de novo
        </button>
        <button type="button" className="btn btn-secondary" onClick={onHome}>
          Trocar o clima
        </button>
      </div>
    </main>
  )
}
