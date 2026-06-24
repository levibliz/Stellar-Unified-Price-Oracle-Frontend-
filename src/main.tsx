import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ErrorBoundary } from './components/ErrorBoundary'
import { PriceProvider } from './context/PriceContext'
import { validateEnv } from './config/schema'
import App from './App'
import './index.css'

validateEnv(import.meta.env as Record<string, string | undefined>)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <PriceProvider>
        <App />
      </PriceProvider>
    </ErrorBoundary>
  </StrictMode>,
)
