import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { iniciarMedicao } from './medicao.js';
import { WA_NUMBER, WA_NUMBER_ONLINE, WA_NUMBER_MIRACEMA } from './utils/constants';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

window.addEventListener('load', () => {
  const ambiente = (import.meta as ImportMeta & { env: { VITE_GA_MEASUREMENT_ID?: string } }).env;
  iniciarMedicao(ambiente.VITE_GA_MEASUREMENT_ID || '', 'https://drbarcellos.vercel.app',
    [WA_NUMBER, WA_NUMBER_ONLINE, WA_NUMBER_MIRACEMA]);
}, { once: true });
