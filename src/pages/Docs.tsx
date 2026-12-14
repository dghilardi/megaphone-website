import type { ComponentProps } from "react";
import { MDXProvider } from "@mdx-js/react";
import HighlightedCode from "../components/docs/HighlightedCode";
import { Callout } from "../components/docs/DocComponents";

import Introduction from "../docs/Introduction.mdx";
import Installation from "../docs/Installation.mdx";
import QuickStart from "../docs/QuickStart.mdx";
import Architecture from "../docs/Architecture.mdx";
import Channels from "../docs/Channels.mdx";
import Integration from "../docs/Integration.mdx";
import ApiEndpoints from "../docs/ApiEndpoints.mdx";
import SdkRust from "../docs/SdkRust.mdx";
import SdkJs from "../docs/SdkJs.mdx";
import Operator from "../docs/Operator.mdx";

const docsSections = [
  {
    title: "Getting Started",
    items: [
      { id: "introduction", title: "Introduction", component: Introduction },
      { id: "installation", title: "Installation", component: Installation },
      { id: "quickstart", title: "Quick Start", component: QuickStart },
    ],
  },
  {
    title: "Core Concepts",
    items: [
      { id: "architecture", title: "Architecture", component: Architecture },
      { id: "channels", title: "Channels", component: Channels },
      { id: "integration", title: "Integration Pattern", component: Integration },
      { id: "kubernetes-operator", title: "Kubernetes Operator", component: Operator },
    ],
  },
  {
    title: "API Reference",
    items: [{ id: "api-endpoints", title: "HTTP API", component: ApiEndpoints }],
  },
  {
    title: "Client SDKs",
    items: [
      { id: "sdk-rust", title: "Rust Client", component: SdkRust },
      { id: "sdk-js", title: "JavaScript Client", component: SdkJs },
    ],
  },
];

const components = {
  h1: (props: ComponentProps<"h2">) => <h2 {...props} />,
  table: (props: ComponentProps<"table">) => (
    <div className="docs-scroll" tabIndex={0} role="group" aria-label="Scrollable table">
      <table {...props} />
    </div>
  ),
  code: HighlightedCode,
  Callout,
};

function Contents() {
  return (
    <nav aria-label="Documentation contents">
      {docsSections.map((section) => (
        <div key={section.title}>
          <p>{section.title}</p>
          <ul>
            {section.items.map(({ id, title }) => (
              <li key={id}><a href={`#${id}`}>{title}</a></li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export default function Docs() {
  return (
    <main id="main-content" tabIndex={-1} className="site-container docs-layout">
      <aside className="docs-sidebar"><Contents /></aside>
      <div className="docs-content">
        <h1>Megaphone documentation</h1>
        <details className="docs-mobile-nav">
          <summary>Table of contents</summary>
          <Contents />
        </details>
        <MDXProvider components={components}>
          {docsSections.flatMap((section) => section.items).map(({ id, component: Content }) => (
            <article id={id} key={id}>
              <Content />
            </article>
          ))}
        </MDXProvider>
      </div>
    </main>
  );
}
