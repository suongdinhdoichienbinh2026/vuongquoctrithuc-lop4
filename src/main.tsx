import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {tryRecoverChunkLoadError} from './utils/lazyWithRetry';

window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  tryRecoverChunkLoadError();
});

createRoot(document.getElementById('root')!).render(<App />);

