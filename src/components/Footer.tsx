import { ArrowUpRight } from 'lucide-react';
import { base, docs, github } from '../site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <a className="wordmark" href={base} aria-label="Megaphone home">
          <img src={`${base}logo.svg`} alt="" width="32" height="32" />
          <span>Megaphone</span>
        </a>
        <nav aria-label="Footer navigation">
          <a href={docs}>Documentation</a>
          <a href={github}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={`${github}/blob/main/LICENSE`}>AGPL-3.0 <ArrowUpRight size={14} aria-hidden="true" /></a>
        </nav>
      </div>
    </footer>
  );
}
