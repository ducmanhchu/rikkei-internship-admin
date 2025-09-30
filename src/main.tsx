/// <reference types="react/canary" />

import './index.css'
import './i18n/config.js'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './redux.js'
import { auth } from '@app/feature'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      {/* <auth.components.KeepAuth /> */}
      <App />
    </Provider>
  </React.StrictMode>,
)
