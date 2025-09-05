/// <reference types="react/canary" />

import './index.css'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'
import { ServiceProvider } from './services/service.js'
import { ServiceImpl } from './services/service.impl.js'

const service = new ServiceImpl();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ServiceProvider.Provider value={service}>
      <Provider store={store}>
        <App />
      </Provider>
    </ServiceProvider.Provider>
  </React.StrictMode>,
)
