import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ReactBrowser } from "react-router-dom";

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReactBrowser>
    <App />
    </ReactBrowser>
  </StrictMode>,
)
