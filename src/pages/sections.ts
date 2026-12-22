import Introduction from '../docs/Introduction.mdx';
import UseCases from '../docs/UseCases.mdx';
import Installation from '../docs/Installation.mdx';
import QuickStart from '../docs/QuickStart.mdx';
import Node from '../docs/Node.mdx';
import Configuration from '../docs/Configuration.mdx';
import Architecture from '../docs/Architecture.mdx';
import Channels from '../docs/Channels.mdx';
import Integration from '../docs/Integration.mdx';
import Operator from '../docs/Operator.mdx';
import ApiEndpoints from '../docs/ApiEndpoints.mdx';
import SdkRust from '../docs/SdkRust.mdx';
import SdkJs from '../docs/SdkJs.mdx';
import Troubleshooting from '../docs/Troubleshooting.mdx';

export const docsGroups = [
  {
    title: 'Getting Started',
    items: [
      { id: 'introduction', title: 'Introduction', component: Introduction, description: 'What Megaphone is: a self-hosted HTTP broker that streams backend events to clients over short-lived channels.' },
      { id: 'use-cases', title: 'Use Cases', component: UseCases, description: 'When Megaphone fits, such as job progress updates, and when to pick something else.' },
      { id: 'installation', title: 'Installation', component: Installation, description: 'Install the Megaphone broker with Docker.' },
      { id: 'quickstart', title: 'Quick Start', component: QuickStart, description: 'Run a local broker, create a channel and send your first event with curl.' },
      { id: 'node', title: 'Node.js Example', component: Node, description: 'Send and read a job progress event with the JavaScript client in Node.js.' },
      { id: 'configuration', title: 'Configuration', component: Configuration, description: 'Configure the Megaphone broker with environment variables.' },
    ],
  },
  {
    title: 'Core Concepts',
    items: [
      { id: 'architecture', title: 'Architecture', component: Architecture, description: 'Routing, Kubernetes, Nginx and production deployment for Megaphone.' },
      { id: 'channels', title: 'Channels', component: Channels, description: 'Read and write addresses, buffering, expiry and reconnects.' },
      { id: 'integration', title: 'Integration Pattern', component: Integration, description: 'Connect a client through a channel handshake with your backend.' },
      { id: 'kubernetes-operator', title: 'Kubernetes Operator', component: Operator, description: 'The experimental Kubernetes operator for Megaphone brokers.' },
    ],
  },
  {
    title: 'API Reference',
    items: [{ id: 'api-endpoints', title: 'HTTP API', component: ApiEndpoints, description: 'Megaphone HTTP endpoints, payloads and error codes.' }],
  },
  {
    title: 'Client SDKs',
    items: [
      { id: 'sdk-rust', title: 'Rust Client', component: SdkRust, description: 'Read typed event streams from Megaphone with the async Rust client.' },
      { id: 'sdk-js', title: 'JavaScript Client', component: SdkJs, description: 'Read Megaphone event streams in browsers and Node.js with RxJS.' },
    ],
  },
  {
    title: 'Help',
    items: [{ id: 'troubleshooting', title: 'Troubleshooting', component: Troubleshooting, description: 'Diagnose 409, 404 and proxy buffering problems.' }],
  },
];

export const sections = docsGroups.flatMap((group) => group.items.map((item) => ({ ...item, group: group.title })));
