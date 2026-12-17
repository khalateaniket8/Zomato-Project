import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import StrorageFoodContext from './Context/StrorageFoodContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrorageFoodContext>
   <BrowserRouter>
    <App />
  </BrowserRouter>
  </StrorageFoodContext>
)
