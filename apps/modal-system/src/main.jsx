import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CssBaseline } from '@mui/material'
import { ModalProvider } from './context/ModalContext'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CssBaseline />
    <ModalProvider>
      <App />
    </ModalProvider>
  </StrictMode>,
)
