import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { CustomHook } from './hooks/customHook.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CustomHook/>
  </StrictMode>
)
