// Export Lovable : réponses d'exemple pour les formulaires publics (aucun backend requis).
import './mock/preview-api';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ToastProvider } from './components/ui/toast';
import './index.css';
import './styles/globals.css';
import './styles/signature.css';
import './styles/carbon.css';
import './styles/marketing-5.4.css';
import './styles/liquid.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <App />
    </ToastProvider>
  </StrictMode>,
);
