import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { DesktopEnvironment } from './components/DesktopEnvironment'
import { ErrorBoundary } from './components/ErrorBoundary'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <DesktopEnvironment />
    </ErrorBoundary>
  </StrictMode>,
)
