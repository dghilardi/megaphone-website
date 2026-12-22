import { ArrowUpRight } from 'lucide-react';
import { base, docs, docsPage, github } from '../site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <a className="wordmark" href={base}>
          <img src={`${base}brand/v1/on-dark.svg`} alt="Megaphone home" width="151" height="32" />
        </a>
        <nav aria-label="Footer navigation">
          <a href={docs}>Documentation</a>
          <a href={docsPage('troubleshooting')}>Troubleshooting</a>
          <a href={github}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={`${github}/blob/main/LICENSE`}>Broker license AGPL-3.0-only <ArrowUpRight size={14} aria-hidden="true" /></a>
        </nav>
      </div>
    </footer>
  );
}
