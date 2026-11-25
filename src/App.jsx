import { useEffect, useState } from 'react'
import { load, save } from './lib/storage.js'
import { End } from './screens/End.jsx'
import { Game } from './screens/Game.jsx'
import { Home } from './screens/Home.jsx'
import { Names } from './screens/Names.jsx'
import { Rules } from './screens/Rules.jsx'
import { DEFAULT_CONFIG } from './theme.js'

const SKIN_META = { date: '#1B1314', roda: '#151413' }

export default function App() {
  const [screen, setScreen] = useState('home') // home | names | game | end | rules
  const [config, setConfig] = useState(() => ({ ...DEFAULT_CONFIG, ...load('config', {}) }))
  const [names, setNames] = useState(() => load('names', []))
  const [stats, setStats] = useState({ seen: 0, skipped: 0 })
  const [gameId, setGameId] = useState(0)

  useEffect(() => {
    save('config', config)
  }, [config])
  useEffect(() => {
    save('names', names)
  }, [names])
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', SKIN_META[config.modo])
  }, [config.modo])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [screen])

  const startGame = () => {
    setGameId((n) => n + 1)
    setScreen('game')
  }

  return (
    <div className={`app skin-${config.modo}`}>
      {screen === 'home' && (
        <Home
          modo={config.modo}
          onModo={(modo) => setConfig((c) => ({ ...c, modo }))}
          onPlay={() => (config.modo === 'roda' ? setScreen('names') : startGame())}
          onRules={() => setScreen('rules')}
        />
      )}
      {screen === 'rules' && <Rules onBack={() => setScreen('home')} />}
      {screen === 'names' && (
        <Names names={names} onChange={setNames} onBack={() => setScreen('home')} onStart={startGame} />
      )}
      {screen === 'game' && (
        <Game
          key={gameId}
          config={config}
          names={names}
          onConfigChange={setConfig}
          onExit={() => setScreen('home')}
          onEnd={(s) => {
            setStats(s)
            setScreen('end')
          }}
        />
      )}
      {screen === 'end' && <End stats={stats} onReplay={startGame} onHome={() => setScreen('home')} />}
    </div>
  )
}
