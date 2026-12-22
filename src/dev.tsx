import { createRoot } from 'react-dom/client';
import App from './App';
import { routes } from './routes';
import { base } from './site';

export function renderDev(root: HTMLElement) {
  const path = window.location.pathname.slice(base.length).replace(/[^/]$/, '$&/');
  const route = routes.find((candidate) => candidate.path === path);
  if (route) document.title = route.title;
  const reactRoot = createRoot(root);
  return new Promise<void>((ready) => {
    reactRoot.render(
      <div ref={(node) => { if (node) ready(); }}>
        <App path={path} />
      </div>,
    );
  });
}
