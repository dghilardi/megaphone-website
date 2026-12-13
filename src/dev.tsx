import { createRoot } from 'react-dom/client';
import App from './App';
import Home from './pages/Home';
import Docs from './pages/Docs';
import { docs } from './site';

export function renderDev(root: HTMLElement) {
  const isDocs = window.location.pathname.replace(/\/$/, '') === docs.replace(/\/$/, '');
  if (isDocs) document.title = "Megaphone Documentation | Quick Start, HTTP API and SDKs";
  const reactRoot = createRoot(root);
  return new Promise<void>((ready) => {
    reactRoot.render(
      <div ref={(node) => { if (node) ready(); }}>
        <App isDocs={isDocs}>{isDocs ? <Docs /> : <Home />}</App>
      </div>,
    );
  });
}
