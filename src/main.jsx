import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './components/Navbar/index.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="main-container">
      <Navbar />
      <App />
    </div>
  </StrictMode>,
)
