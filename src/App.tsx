import type { ReactNode } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function App({ children, isDocs = false }: { children: ReactNode; isDocs?: boolean }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar isDocs={isDocs} />
      {children}
      <Footer />
    </>
  );
}
