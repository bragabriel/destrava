import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fontes embutidas (latin) pra funcionar offline desde a primeira abertura.
import '@fontsource/bricolage-grotesque/latin-800.css'
import '@fontsource/caveat/latin-700.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-500.css'
import '@fontsource/dm-sans/latin-700.css'
import './styles.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
