
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// Kembali ke homepage jika halaman detail di-refresh
const navigation = performance.getEntriesByType('navigation')[0]
const basePath = import.meta.env.BASE_URL

const homePath = new URL(basePath, window.location.origin).pathname

if (
  navigation?.type === 'reload' &&
  window.location.pathname !== homePath
) {
  window.history.replaceState(null, '', homePath)
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={basePath}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
