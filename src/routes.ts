import { sections } from './pages/sections';

// Paths are relative to the site base. Used by the dev server and the prerender.
export const routes = [
  {
    path: '',
    title: 'Megaphone | Stream backend events over HTTP',
    description: 'Megaphone is a self-hosted HTTP broker that streams backend events to clients over short-lived channels.',
  },
  {
    path: 'docs/',
    title: 'Megaphone Documentation | Quick Start, HTTP API and SDKs',
    description: 'Run Megaphone with Docker, create a channel, publish your first HTTP event and connect with the JavaScript or Rust SDK.',
  },
  ...sections.map(({ id, title, description }) => ({
    path: `docs/${id}/`,
    title: `${title} | Megaphone Documentation`,
    description,
  })),
];
