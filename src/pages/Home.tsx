import { ArrowRight, Github, Monitor, Server } from 'lucide-react';
import { base, dockerCommand, docsPage, github } from '../site';

const org = 'https://github.com/dghilardi';

const steps = [
  { title: 'Create a channel', route: 'POST /create', detail: 'Your backend asks Megaphone for a channel. It gives the read address to the client and keeps the write address.' },
  { title: 'Publish an event', route: 'POST /write/…', detail: 'Your worker sends a JSON update to the write address. Megaphone buffers it until the client reads it.' },
  { title: 'Read updates', route: 'GET /read/…', detail: 'The client listens on the read address. Megaphone streams newline-delimited JSON over HTTP during each long poll.' },
];

const limits = [
  { title: 'One active reader per channel', detail: 'An overlapping read gets 409. Give each independent client its own channel.' },
  { title: 'Several streams per reader', detail: 'One reader can follow several stream IDs on its channel.' },
  { title: 'Buffered in memory', detail: 'Channels are short-lived. A broker restart loses them and their queued events.' },
  { title: 'No replay', detail: 'There is no acknowledgement or redelivery API.' },
  { title: 'State stays on your backend', detail: 'When a client returns, reload the job status, then open a channel again.' },
];

const packages = [
  {
    name: 'Broker', pkg: 'megaphone-broker', registry: 'crates.io', url: 'https://crates.io/crates/megaphone-broker',
    description: 'Self-hosted HTTP broker for streaming backend events to clients over short-lived channels.',
    install: 'docker pull dghila/megaphone:0.11.4', guide: docsPage('quickstart'), source: github, license: 'AGPL-3.0-only',
  },
  {
    name: 'JavaScript SDK', pkg: 'megaphone-client', registry: 'npm', url: 'https://www.npmjs.com/package/megaphone-client',
    description: 'Read event streams with RxJS in browsers and Node.js.',
    install: 'npm install megaphone-client rxjs', guide: docsPage('sdk-js'), source: `${org}/megaphone-js`, license: 'MIT',
  },
  {
    name: 'Rust SDK', pkg: 'megaphone', registry: 'crates.io', url: 'https://crates.io/crates/megaphone',
    description: 'Async client for reading typed event streams over HTTP.',
    install: 'cargo add megaphone --features client', guide: docsPage('sdk-rust'), source: `${org}/megaphone-client`, license: 'MIT',
  },
  {
    name: 'Kubernetes operator', pkg: 'megaphone-operator', registry: 'crates.io', url: 'https://crates.io/crates/megaphone-operator',
    description: 'Deploys and manages brokers on Kubernetes. Test it in your environment before relying on it.',
    install: `kubectl apply -f https://raw.githubusercontent.com/dghilardi/megaphone-operator/main/kube/megaphone-crd.yml`,
    guide: docsPage('kubernetes-operator'), source: `${org}/megaphone-operator`, license: 'MIT', experimental: true,
  },
];

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero-band" aria-labelledby="hero-title">
        <div className="site-container hero-layout">
          <div className="hero-copy">
            <h1 id="hero-title">Stream backend events over HTTP.</h1>
            <p>Megaphone is a self-hosted HTTP broker. Your services post JSON events. Megaphone handles the connections that deliver them to browsers and apps.</p>
            <div className="hero-actions">
              <a className="action action-primary" href={docsPage('quickstart')}>Send your first event <ArrowRight size={18} aria-hidden="true" /></a>
              <a className="action action-secondary" href={`${org}/megaphone-demo`}><Github size={18} aria-hidden="true" /> Run the chat demo</a>
            </div>
          </div>
          <figure className="job-example" aria-labelledby="job-caption">
            <figcaption id="job-caption">A worker reports progress. The browser updates.</figcaption>
            <p>Your backend publishes</p>
            <pre><code><b>POST</b> {'/write/{producer}/progress\n{ "percent": '}<em>42</em>{' }'}</code></pre>
            <p>The browser reads <span>(abridged)</span></p>
            <pre><code><b>GET</b> {'/read/{consumer}\n{ "sid": "progress",\n  "body": { "percent": '}<em>42</em>{' } }'}</code></pre>
            <div className="job-progress">
              <progress max={100} value={42} aria-label="Job progress in the browser">42%</progress>
              <span aria-hidden="true">42%</span>
            </div>
          </figure>
        </div>
      </section>

      <section id="how-it-works" className="site-container landing-section" aria-labelledby="flow-title">
        <div className="section-lead">
          <h2 id="flow-title">One channel. Three steps.</h2>
          <p>Each channel has separate read and write addresses. Your application decides who receives them.</p>
        </div>
        <figure className="delivery" aria-label="Events travel from your backend through Megaphone to your app">
          <span><Server aria-hidden="true" size={26} />Backend</span>
          <div className="transport"><code>POST /write/…</code><ArrowRight aria-hidden="true" /></div>
          <span><img src={`${base}brand/v1/icon.svg`} alt="" width="34" height="34" />Megaphone</span>
          <div className="transport"><code>NDJSON</code><ArrowRight aria-hidden="true" /></div>
          <span><Monitor aria-hidden="true" size={26} />Client</span>
        </figure>
        <ol className="integration-steps">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <code>{step.route}</code>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
        <a className="text-link" href={docsPage('architecture')}>Explore the architecture <ArrowRight size={16} aria-hidden="true" /></a>
      </section>

      <section className="limits-band" id="features" aria-labelledby="limits-title">
        <div className="site-container landing-section">
          <div className="section-lead">
            <h2 id="limits-title">When to use Megaphone</h2>
            <p>Use Megaphone for job progress, notifications, chat and streaming responses. If readers need to replay missed events, store the history in your application.</p>
            <a className="text-link" href={docsPage('use-cases')}>Compare use cases <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <ul className="limits-list">
            {limits.map(({ title, detail }) => (
              <li key={title}><h3>{title}</h3><p>{detail}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="start-band" id="quickstart" aria-labelledby="start-title">
        <div className="site-container start-layout">
          <div className="section-lead">
            <h2 id="start-title">Run a broker locally.</h2>
            <p>Start Megaphone on port 3000 with Docker. Then create a channel and send your first event.</p>
            <a className="text-link" href={docsPage('quickstart')}>Read the quick start <ArrowRight size={17} aria-hidden="true" /></a>
            <a className="text-link" href={docsPage('node')}>Try it from Node.js <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
          <div className="terminal"><pre data-copy="Docker command"><code>{dockerCommand}</code></pre></div>
        </div>
      </section>

      <section className="site-container landing-section" id="ecosystem" aria-labelledby="ecosystem-title">
        <div className="section-lead">
          <h2 id="ecosystem-title">Broker, clients and tooling.</h2>
          <p>Use the HTTP API directly, or start with an SDK. To see them working together, <a className="inline-link" href={`${org}/megaphone-demo`}>run the chat demo</a> (React, Deno and Nginx, MIT).</p>
        </div>
        <ul className="package-list">
          {packages.map(({ name, pkg, registry, url, description, install, guide, source, license, experimental }) => (
            <li key={pkg}>
              <h3>{name}{experimental && <span className="badge">Experimental</span>}</h3>
              <p>{description}</p>
              <pre data-copy={`${name} command`}><code>{install}</code></pre>
              <p className="package-links">
                <a className="text-link" href={guide}>Guide<span className="sr-only"> for {name}</span></a>
                <a className="text-link" href={url}>{pkg} on {registry}</a>
                <a className="text-link" href={source}>Source<span className="sr-only"> of {name}</span></a>
                <span>{license}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
