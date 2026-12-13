import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import Home from './pages/Home';
import Docs from './pages/Docs';

export function render(page: 'home' | 'docs') {
  const isDocs = page === 'docs';
  return renderToStaticMarkup(
    <App isDocs={isDocs}>{isDocs ? <Docs /> : <Home />}</App>,
  );
}
