# Megaphone Website

The official landing page for **Megaphone**, a real-time connectivity layer designed to simplify event-driven communication between microservices and frontend clients.

[![Built with React](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev/)
[![Built with Vite](https://img.shields.io/badge/Vite-8-purple.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC.svg)](https://tailwindcss.com/)

---

## 📣 What is Megaphone?

Megaphone abstracts the complexity of long-polling and streaming. It allows developers to build resilient, event-driven architectures without having to manage persistent connections within their business logic.

Megaphone streams events from backend services to frontend clients over HTTP. Its in-memory channels buffer recent events and expire after inactivity.

## ✨ Key Features

- **Smart Buffering**: Short-lived, in-memory buffering for recent events.
- **Protocol Agnostic**: Standard HTTP streaming support, designed for extensibility.
- **Kubernetes Native**: Easy deployment with a dedicated Operator and standard K8s CRDs.
- **Developer First**: Ready-to-use clients for Rust and TypeScript with clean, typed APIs.

## 🛠 Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/dghilardi/megaphone-website.git
   cd megaphone-website
   ```

2. Install dependencies:
   ```bash
   npm ci
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## 📂 Project Structure

```text
src/
├── components/        # Shared navigation, footer, and documentation components
├── pages/             # Landing page and documentation
├── App.tsx            # Shared site layout
├── entry-server.tsx  # Build-time page rendering
└── index.css          # Global styles and Tailwind imports
```

The build writes static HTML for the landing page and documentation to `dist/`. Use `npm run preview` to check the output under `/megaphone-website/`, the GitHub Pages base path.

## 🏗 How It Works

Megaphone uses a simple **Producer-Consumer** model:

1. **Create a Channel**: Dynamically generate read/write addresses.
2. **Publish Events**: Microservices POST data to the producer address.
3. **Stream to Client**: Frontend clients connect to the consumer address and receive a real-time stream.

## 🌐 Ecosystem

Megaphone is more than just a landing page. It's a complete ecosystem:

- **[Megaphone Server](https://github.com/dghilardi/megaphone)**: The core Rust reverse proxy and streaming server.
- **[Megaphone JS](https://github.com/dghilardi/megaphone-js)**: TypeScript client for browser and Node.js.
- **[Megaphone Operator](https://github.com/dghilardi/megaphone-operator)**: Kubernetes Operator for managing deployments.
- **[Megaphone Client](https://github.com/dghilardi/megaphone-client)**: Rust client library for backend services.

---

Built with ❤️ by the Megaphone team.
