[![Megaphone](https://dghilardi.github.io/megaphone-website/brand/v1/readme.png)](https://dghilardi.github.io/megaphone-website/)

# Megaphone Website

The website and integration guides for [Megaphone](https://github.com/dghilardi/megaphone), a self-hosted HTTP broker that streams backend events to clients over short-lived channels.

[Website](https://dghilardi.github.io/megaphone-website/) · [First event](https://dghilardi.github.io/megaphone-website/docs/#quickstart) · [HTTP API](https://dghilardi.github.io/megaphone-website/docs/#api-endpoints) · [Chat demo](https://github.com/dghilardi/megaphone-demo)

## Run locally

Use Node.js 24 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the URL Vite prints, including the `/megaphone-website/` base path.

## Update the guides

Edit the MDX files in [src/docs](src/docs). Keep published section IDs stable. Package READMEs and registry pages link directly to them. Test snippets against the published broker and clients.

Before submitting changes, check the production HTML as well as the development site.

```sh
npm run lint
npm run build
node scripts/check-links.mjs
npm run preview
```

The build prerenders the React pages to `dist/`. The [Pages workflow](.github/workflows/deploy.yml) deploys that directory on pushes to `main`.

## Shared artwork

Use the [icon](public/brand/v1/icon.svg) or one of the wordmarks for [light](public/brand/v1/on-light.svg) and [dark](public/brand/v1/on-dark.svg) backgrounds. The lettering uses [Manrope](public/fonts/manrope-OFL.txt).

For package READMEs, use the self-contained PNG on its own dark background. Keep this absolute URL available for previously published versions.

```md
[![Megaphone](https://dghilardi.github.io/megaphone-website/brand/v1/readme.png)](https://dghilardi.github.io/megaphone-website/)
```
