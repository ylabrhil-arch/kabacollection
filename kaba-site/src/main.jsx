import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Load brand fonts after the first frame so they never block initial rendering.
requestAnimationFrame(() => {
  const fontStylesheet = document.createElement('link')
  fontStylesheet.rel = 'stylesheet'
  fontStylesheet.href = 'https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800;900&family=Cormorant+Garamond:wght@600&family=Jost:wght@300;400;500&display=swap'
  fontStylesheet.media = 'print'
  fontStylesheet.addEventListener('load', () => { fontStylesheet.media = 'all' }, { once: true })
  document.head.appendChild(fontStylesheet)
})
