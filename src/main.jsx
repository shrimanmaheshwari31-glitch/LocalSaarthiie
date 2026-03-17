import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './srcui_extracted/styles/index.css' // Tailwind setup
import './index.css' // Existing vanilla CSS
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
