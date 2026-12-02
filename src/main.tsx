import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/theme.css';
import App from './App.tsx';
import { StandalonePage, type StandalonePageName } from './StandalonePage.tsx';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Ignore SW registration failure in restricted environments
    });
  });
}

const STANDALONE_PAGES: readonly StandalonePageName[] = [
  'LoginView',
  'NodalOfficerPortal',
  'OfficialPortal',
  'PhotoLightbox',
  'PortalLinksBar',
  'ResolutionCard',
  'TopBar',
  'VillagerPortal',
  'WorkerPortal',
];

function isStandalonePage(value: string | null | undefined): value is StandalonePageName {
  return Boolean(value && (STANDALONE_PAGES as readonly string[]).includes(value));
}

const requestedPage =
  new URLSearchParams(window.location.search).get('page') ??
  import.meta.env.VITE_STANDALONE_PAGE;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isStandalonePage(requestedPage) ? <StandalonePage page={requestedPage} /> : <App />}
  </StrictMode>
);
