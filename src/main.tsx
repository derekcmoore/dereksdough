import React from 'react'
import ReactDOM from 'react-dom/client'
// Global styles load first so component modules can override them.
import './index.scss'
import App from './App.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
