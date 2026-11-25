import { useEffect, useRef } from 'react'

export function FaiscaModal({ onConfirm, onCancel }) {
  const confirmRef = useRef(null)
  useEffect(() => {
    confirmRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onCancel()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onCancel])

  return (
    <div className="modal-backdrop">
      <div role="alertdialog" aria-modal="true" aria-labelledby="faisca-title" aria-describedby="faisca-desc" className="modal">
        <span className="faisca-badge">Faísca · +16</span>
        <h2 id="faisca-title">Esse tema é +16. Bora?</h2>
        <p id="faisca-desc">Perguntas de flerte, nada pesado. Dá pra desligar quando quiser.</p>
        <div className="modal-actions">
          <button ref={confirmRef} type="button" className="btn btn-faisca" onClick={onConfirm}>
            Ativar
          </button>
          <button type="button" className="btn btn-ghost-dark" onClick={onCancel}>
            Agora não
          </button>
        </div>
      </div>
    </div>
  )
}
