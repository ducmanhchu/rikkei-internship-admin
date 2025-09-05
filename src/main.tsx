/// <reference types="react/canary" />

import './index.css'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'
import { ServiceProvider } from './services/service.js'
import { service } from './services/index.js'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ServiceProvider.Provider value={service}>
      <Provider store={store}>
        <App />
      </Provider>
    </ServiceProvider.Provider>
  </React.StrictMode>,
)
