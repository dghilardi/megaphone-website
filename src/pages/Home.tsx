import {
  ArrowDown, ArrowRight, ArrowUpRight, Box, Braces, Code2, Copy, Github,
  Layers3, Megaphone, Monitor, Server, Terminal, Workflow,
} from 'lucide-react';
import { dockerCommand, docs, github } from '../site';


const steps = [
  { title: 'Create a channel', route: 'POST /create', detail: 'Your backend asks Megaphone for a channel. It gives the read address to the client and keeps the write address.' },
  { title: 'Publish an event', route: 'POST /write/…', detail: 'When there’s news, the backend sends a JSON event with an ordinary HTTP request.' },
  { title: 'Read updates', route: 'GET /read/…', detail: 'The client listens on the read address. Megaphone streams newline-delimited JSON over HTTP during each long poll.' },
];

const tools = [
  { name: 'JavaScript SDK', description: 'Subscribe to channels from a browser or Node.js.', icon: Braces, label: 'JavaScript guide', href: `${docs}#sdk-js` },
  { name: 'Rust SDK', description: 'Consume channel messages in a Rust application.', icon: Code2, label: 'Rust guide', href: `${docs}#sdk-rust` },
  { name: 'Kubernetes operator', description: 'Deploy and manage Megaphone on Kubernetes.', icon: Box, label: 'Operator on GitHub', href: `${github}-operator`, external: true },
];

function DeliveryDiagram() {
  return (
    <figure className="delivery-diagram" aria-labelledby="delivery-caption" data-delivery-diagram>
      <figcaption className="diagram-caption" id="delivery-caption">
        <span><Workflow size={16} aria-hidden="true" /> Event delivery</span>
        <span className="diagram-transport">HTTP</span>
      </figcaption>
      <ol className="diagram-flow">
        <li className="flow-node">
          <span className="flow-icon"><Server size={22} aria-hidden="true" /></span>
          <div><strong>Backend service</strong><span>Publishes an event</span></div>
          <code>POST /write/…</code>
          <span className="flow-packet" aria-hidden="true" />
        </li>
        <li className="flow-node flow-broker">
          <span className="flow-icon"><Megaphone size={22} aria-hidden="true" /></span>
          <div><strong>Megaphone</strong><span>Buffers and delivers events</span></div>
          <span className="flow-packet" aria-hidden="true" />
        </li>
        <li className="flow-node">
          <span className="flow-icon"><Monitor size={22} aria-hidden="true" /></span>
          <div><strong>Frontend client</strong><span>Receives the update</span></div>
          <code>GET /read/…</code>
        </li>
      </ol>
    </figure>
  );
}

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero-band" aria-labelledby="hero-title">
        <div className="site-container hero-layout">
          <div className="hero-copy">
            <h1 id="hero-title">Stream backend events to your frontend.</h1>
            <p>Megaphone is a self-hosted HTTP broker for real-time updates. Your services publish events with a POST request. Megaphone handles the connections that deliver them to clients.</p>
            <div className="hero-actions">
              <a className="action action-primary" href="#quickstart">Get started <ArrowRight size={18} aria-hidden="true" /></a>
              <a className="action action-secondary" href={github}><Github size={18} aria-hidden="true" /> View on GitHub</a>
            </div>
            <a className="hero-text-link" href="#how-it-works"><ArrowDown size={16} aria-hidden="true" /> See how events move</a>
          </div>
          <DeliveryDiagram />
        </div>
      </section>

      <section className="use-case-band" id="features" aria-labelledby="use-cases-title">
        <div className="site-container use-case-layout">
          <h2 id="use-cases-title">Built for updates that arrive after the request.</h2>
          <ul>
            <li>Progress from background jobs</li>
            <li>Live chat and notifications</li>
            <li>Streaming responses</li>
          </ul>
        </div>
      </section>

      <section id="how-it-works" className="site-container landing-section" aria-labelledby="flow-title">
        <div className="section-lead">
          <h2 id="flow-title">One channel. Three steps.</h2>
          <p>Each channel has separate read and write addresses. Your application decides who receives them.</p>
        </div>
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
        <div className="architecture-note">
          <Layers3 size={22} aria-hidden="true" />
          <p>Channels are short-lived and buffered in memory. Manage durable storage in your application.</p>
          <a className="text-link" href={`${docs}#architecture`}>Explore the architecture <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="start-band" id="quickstart" aria-labelledby="start-title">
        <div className="site-container start-layout">
          <div className="section-lead">
            <h2 id="start-title">Run a broker locally.</h2>
            <p>Start Megaphone on port 3000 with Docker. Then follow the guide to create a channel and send your first event.</p>
            <a className="text-link" href={`${docs}#quickstart`}>Read the quick start <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
          <div className="terminal">
            <div className="terminal-bar">
              <span><Terminal size={17} aria-hidden="true" /> Terminal</span>
              <button type="button" className="copy-command" data-copy-command hidden>
                <Copy size={15} aria-hidden="true" /> Copy command
              </button>
            </div>
            <pre><code id="docker-command">{dockerCommand}</code></pre>
            <span className="sr-only" role="status" id="copy-status" />
          </div>
        </div>
      </section>

      <section className="site-container landing-section ecosystem" id="ecosystem" aria-labelledby="ecosystem-title">
        <div className="section-lead">
          <h2 id="ecosystem-title">Connect clients. Run it your way.</h2>
          <p>The broker is open source. Use the HTTP API directly, or start with an SDK and deployment tooling.</p>
        </div>
        <ul className="ecosystem-list">
          {tools.map(({ name, description, icon: Icon, label, href, external }) => (
            <li key={name}>
              <Icon size={22} aria-hidden="true" />
              <div><h3>{name}</h3><p>{description}</p></div>
              <a className="text-link" href={href}>
                {label}
                {external ? <ArrowUpRight size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
