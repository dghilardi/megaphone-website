import { Github } from 'lucide-react';
import { base, docsPage, github } from '../site';

export default function Navbar({ isDocs }: { isDocs: boolean }) {
  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <a className="wordmark" href={base}>
          <img src={`${base}brand/v1/on-dark.svg`} alt="Megaphone home" width="151" height="32" />
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          <a className="header-section-link" href={`${base}#how-it-works`}>How it works</a>
          <a className="header-section-link" href={`${base}#ecosystem`}>Packages</a>
          <a href={docsPage('introduction')} aria-current={isDocs ? 'page' : undefined}>Docs</a>
          <a className="github-link" href={github} aria-label="Megaphone on GitHub">
            <Github size={19} aria-hidden="true" /><span>GitHub</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
