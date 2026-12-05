import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles.css'
import './styles/variables.css';
import './styles/globals.css';

import './styles/theme.css';

import './styles/landing.css';
import './styles/dashboard.css';
import './styles/tables.css';
import './styles/modals.css';
import './styles/auth.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)