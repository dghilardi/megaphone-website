import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Docs from './pages/Docs';
import { sections } from './pages/sections';

export default function App({ path }: { path: string }) {
  const isDocs = path.startsWith('docs/');
  const section = sections.find(({ id }) => path === `docs/${id}/`);
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar isDocs={isDocs} />
      {isDocs ? <Docs current={section} /> : <Home />}
      <Footer />
    </>
  );
}
