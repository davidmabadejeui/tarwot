import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import '../design-system/tokens.css';
import './base.css';
import './components/components.css';
import './home-dashboard-desktop.css';
import './app.css';
import './search-notifications.css';
import './onboarding.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
