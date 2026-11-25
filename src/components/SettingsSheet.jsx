import { useEffect, useRef, useState } from 'react'
import { BASE_THEMES, THEMES } from '../theme.js'
import { FaiscaModal } from './FaiscaModal.jsx'
import { CheckIcon, CloseIcon } from './Icons.jsx'
import { Segmented, Switch } from './Switch.jsx'

const PULOS = [
  { value: '0', label: '0' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: 'inf', label: '∞' },
]
const ORDEM = [
  { value: 'vez', label: 'Um de cada vez' },
  { value: 'sorteio', label: 'No sorteio' },
]

// Folha de ajustes que sobe por cima do jogo. Fechar volta pra mesma carta.
export function SettingsSheet({ config, onChange, onClose }) {
  const [askFaisca, setAskFaisca] = useState(false)
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && !askFaisca && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, askFaisca])

  const set = (patch) => onChange({ ...config, ...patch })
  const mix = BASE_THEMES.every((t) => config.temas.includes(t))

  const toggleTheme = (id) => {
    const has = config.temas.includes(id)
    const temas = has ? config.temas.filter((t) => t !== id) : [...config.temas, id]
    if (temas.length > 0) set({ temas }) // sempre pelo menos um tema
  }

  return (
    <div
      className="sheet-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div role="dialog" aria-modal="true" aria-labelledby="ajustes-title" className="sheet">
        <div className="sheet-head">
          <span className="sheet-handle" aria-hidden="true" />
          <div className="sheet-title-row">
            <h2 id="ajustes-title">Ajustes</h2>
            <button ref={closeRef} type="button" className="icon-btn round" aria-label="Fechar e voltar pro jogo" onClick={onClose}>
              <CloseIcon size={18} stroke={2.4} />
            </button>
          </div>
          <p className="muted small">Vale a partir da próxima carta.</p>
        </div>

        <div className="sheet-body">
          <section className="field">
            <h3 className="eyebrow">Temas</h3>
            <div className="chips">
              <button
                type="button"
                aria-pressed={mix}
                className={`chip${mix ? ' is-on chip-cream' : ''}`}
                onClick={() => !mix && set({ temas: [...BASE_THEMES] })}
              >
                Mistura tudo
              </button>
              {BASE_THEMES.map((id) => {
                const on = config.temas.includes(id)
                const t = THEMES[id]
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={on}
                    className={`chip${on ? ' is-on' : ''}`}
                    style={on ? { background: t.bg, borderColor: t.bg, color: t.ink } : undefined}
                    onClick={() => toggleTheme(id)}
                  >
                    {on ? <CheckIcon size={16} stroke={2.6} /> : <span className="chip-dot" style={{ background: t.bg }} />}
                    {t.label}
                  </button>
                )
              })}
            </div>
          </section>

          <section className="row-card">
            <div>
              <span id="faisca-label" className="row-title">
                Faísca <span className="badge-16">+16</span>
              </span>
              <span className="muted small">Flerte e uma pitada de pimenta</span>
            </div>
            <Switch
              checked={config.faisca}
              labelledBy="faisca-label"
              onChange={(on) => (on ? setAskFaisca(true) : set({ faisca: false }))}
            />
          </section>

          <section className="row-card">
            <div>
              <span id="ritmo-label" className="row-title">Subir intensidade aos poucos</span>
              <span className="muted small">Começa leve e vai aprofundando</span>
            </div>
            <Switch checked={config.ritmo} labelledBy="ritmo-label" onChange={(ritmo) => set({ ritmo })} />
          </section>

          <section className="field">
            <h3 className="eyebrow">Pulos por pessoa</h3>
            <Segmented label="Pulos por pessoa" options={PULOS} value={config.pulos} onChange={(pulos) => set({ pulos })} />
          </section>

          {config.modo === 'roda' && (
            <section className="field">
              <h3 className="eyebrow">A vez vai</h3>
              <Segmented label="Ordem da vez" options={ORDEM} value={config.ordem} onChange={(ordem) => set({ ordem })} />
            </section>
          )}
        </div>

        <div className="sheet-foot">
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Voltar pro jogo
          </button>
        </div>
      </div>

      {askFaisca && (
        <FaiscaModal
          onConfirm={() => {
            set({ faisca: true })
            setAskFaisca(false)
          }}
          onCancel={() => setAskFaisca(false)}
        />
      )}
    </div>
  )
}
