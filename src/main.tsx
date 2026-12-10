import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import NavigationBar from './components/NavigationBar.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NavigationBar />
  </StrictMode>,
)
