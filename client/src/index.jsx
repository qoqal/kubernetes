import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';

ReactDOM.render(<App />, document.getElementById('root'));

// Retire the previous CRA worker so cached pages can receive security updates.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(registrations => {
    const scope = new URL(import.meta.env.BASE_URL, window.location.origin).href;
    for (const registration of registrations) {
      if (registration.scope === scope) registration.unregister();
    }
  }).catch(console.error);
}
