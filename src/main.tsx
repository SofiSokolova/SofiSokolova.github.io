import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import './styles/global.css';

import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';

const container = document.getElementById('root');
if (!container) throw new Error('No #root element in index.html');

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The production build ships prerendered HTML (scripts/prerender.mjs): hydrate it.
// The dev server serves an empty #root: render from scratch.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
