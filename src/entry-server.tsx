import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';

export { routes } from './routes';

export function render(path: string) {
  return renderToStaticMarkup(<App path={path} />);
}
