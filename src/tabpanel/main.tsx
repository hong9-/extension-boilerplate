import React from 'react'
import { createRoot } from 'react-dom/client'
import '../popup/styles.css'

function App() {
  return <div className="p-4">Hello Tabpanel</div>
}

const root = createRoot(document.getElementById('root')!)
root.render(<App />)
