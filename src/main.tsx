import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { authorSignature } from "./lib/signature"

// Quiet authorship mark, visible only in the browser console.
console.info(`%cbuilt by ${authorSignature()}`, "color:#8a8a8a");

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
