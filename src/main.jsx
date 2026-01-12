import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import JeuDe from './JeuDe.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <JeuDe />
  </StrictMode>,
)
