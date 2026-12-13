import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import '@fontsource/instrument-serif/400-italic.css'
import './index.css'
import App from './App.tsx'

// Cookie-free visit counts (GoatCounter), only on the built site and only once VITE_GOATCOUNTER holds the site code.
// Links with data-goatcounter-click (the CV downloads) are counted as events by the same script.
const goatcounter = import.meta.env.VITE_GOATCOUNTER
if (import.meta.env.PROD && goatcounter) {
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://gc.zgo.at/count.js'
  s.dataset.goatcounter = `https://${goatcounter}.goatcounter.com/count`
  document.head.append(s)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
