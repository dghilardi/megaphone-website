import { Github } from 'lucide-react';
import { base, docs, github } from '../site';

export default function Navbar({ isDocs }: { isDocs: boolean }) {
  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <a className="wordmark" href={base} aria-label="Megaphone home">
          <img src={`${base}logo.svg`} alt="" width="34" height="34" />
          <span>Megaphone</span>
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          <a className="header-section-link" href={`${base}#how-it-works`}>How it works</a>
          <a className="header-section-link" href={`${base}#ecosystem`}>Ecosystem</a>
          <a href={docs} aria-current={isDocs ? 'page' : undefined}>Docs</a>
          <a className="github-link" href={github} aria-label="Megaphone on GitHub">
            <Github size={19} aria-hidden="true" /><span>GitHub</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
