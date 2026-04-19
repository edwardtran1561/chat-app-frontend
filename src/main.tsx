// Core
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
// Font Imports
import "@fontsource/inter"
import "@fontsource/inter/600"
import "@fontsource/inter/600-italic"
import "@fontsource/inter/700-italic"
// Global styles
import './global.css'
// Libs
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
