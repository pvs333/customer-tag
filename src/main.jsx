import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BehaviorProvider } from './store/behaviorStore.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BehaviorProvider>
      <App />
    </BehaviorProvider>
  </React.StrictMode>,
)
