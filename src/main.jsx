import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

if (typeof window !== 'undefined') {
  console.log(
    '%c refaldi. %c Lagi ngecek source code ya? Tenang, kodenya rapi kok. Kalau cocok, langsung aja ke bagian Kontak.',
    'background:#E0702B;color:#F7F7F5;padding:3px 6px;font-weight:700;font-family:monospace;',
    'color:#6B6B68;font-family:monospace;'
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
