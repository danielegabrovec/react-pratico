import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './stili/base.css'
import App from './App.jsx'
import ContattiProvider from './dati/ContattiProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ContattiProvider>
        <App />
      </ContattiProvider>
    </BrowserRouter>
  </StrictMode>,
)
