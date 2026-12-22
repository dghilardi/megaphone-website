import type { ComponentProps } from 'react';
import { MDXProvider } from '@mdx-js/react';
import HighlightedCode from '../components/docs/HighlightedCode';
import { Callout } from '../components/docs/DocComponents';
import { docs, docsPage } from '../site';
import { docsGroups, sections } from './sections';

type Section = (typeof sections)[number];

// Anchors inside a section, so section pages can link to them. The build fails on a missing one.
const subAnchors: Record<string, string> = {
  'write-batch': 'api-endpoints',
  'production-deployment': 'architecture',
};

function pageHref(href: string | undefined, current: string) {
  if (!href?.startsWith('#')) return href;
  const anchor = href.slice(1);
  const owner = sections.some(({ id }) => id === anchor) ? anchor : subAnchors[anchor];
  if (!owner || owner === current) return href;
  return `${docsPage(owner)}${owner === anchor ? '' : href}`;
}

function Table(props: ComponentProps<'table'>) {
  return (
    <div className="docs-scroll" tabIndex={0} role="group" aria-label="Scrollable table">
      <table {...props} />
    </div>
  );
}

function mdxComponents(current?: Section) {
  const shared = { table: Table, code: HighlightedCode, Callout };
  if (!current) {
    return { ...shared, h1: (props: ComponentProps<'h2'>) => <h2 {...props} /> };
  }
  const title = (props: ComponentProps<'h1'>) => <h1 {...props} />;
  return {
    ...shared,
    h1: title,
    h2: title,
    a: ({ href, ...props }: ComponentProps<'a'>) => <a {...props} href={pageHref(href, current.id)} />,
  };
}

function Contents({ current }: { current?: Section }) {
  return (
    <nav aria-label="Documentation contents">
      <a href={docs} aria-current={current ? undefined : 'page'}>All on one page</a>
      {docsGroups.map((group) => (
        <div key={group.title}>
          <p>{group.title}</p>
          <ul>
            {group.items.map(({ id, title }) => (
              <li key={id}>
                <a href={current ? docsPage(id) : `#${id}`} aria-current={current?.id === id ? 'page' : undefined}>{title}</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function Pager({ current }: { current: Section }) {
  const index = sections.findIndex(({ id }) => id === current.id);
  const previous = sections[index - 1];
  const next = sections[index + 1];
  return (
    <nav className="docs-pager" aria-label="Previous and next page">
      {previous && <a className="pager-previous" href={docsPage(previous.id)}><span>Previous</span>{previous.title}</a>}
      {next && <a className="pager-next" href={docsPage(next.id)}><span>Next</span>{next.title}</a>}
    </nav>
  );
}

export default function Docs({ current }: { current?: Section }) {
  return (
    <main id="main-content" tabIndex={-1} className="site-container docs-layout">
      <aside className="docs-sidebar"><Contents current={current} /></aside>
      <div className="docs-content">
        {current ? (
          <p className="docs-crumbs"><a href={docs}>Documentation</a> / {current.group}</p>
        ) : (
          <>
            <h1>Megaphone documentation</h1>
            <p className="docs-intro">Every guide on one page. Each section also has a page of its own.</p>
          </>
        )}
        <details className="docs-mobile-nav">
          <summary>Table of contents</summary>
          <Contents current={current} />
        </details>
        <MDXProvider components={mdxComponents(current)}>
          {(current ? [current] : sections).map(({ id, title, component: Content }) => (
            <article id={id} key={id}>
              <Content />
              {!current && <p className="docs-permalink"><a href={docsPage(id)}>Open {title} as a page</a></p>}
            </article>
          ))}
        </MDXProvider>
        {current && <Pager current={current} />}
      </div>
    </main>
  );
}
