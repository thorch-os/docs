# Thorch Documentation (`thorch.org`)

Official website and documentation source for **[Thorch](https://github.com/thorch-os/thorch)** — an experimental Arch Linux ARM (`aarch64`) distribution for the AYN Thor (Qualcomm SM8550 / QCS8550).

Built with [Astro](https://astro.build) + [Starlight](https://starlight.astro.build) as **100% static HTML, CSS, and offline Pagefind search** (`dist/`), designed to host at **$0/month** on Cloudflare with unlimited static bandwidth.

## Local Development

Requires Node.js 22.23+ (see [`.nvmrc`](.nvmrc)).

```bash
npm install
npm run dev       # Local dev server with live reload (http://localhost:4321)
npm run verify    # Run astro check, static production build, and internal link check
npm run preview   # Preview the built static site from ./dist
```

All documentation pages live as Markdown / MDX files under [`src/content/docs/`](src/content/docs/) and sidebar navigation is configured in [`astro.config.mjs`](astro.config.mjs).

## Hosting & Deployment on Cloudflare ($0 / month)

Because this project outputs pure static files into `./dist` with no server runtime or Worker script ([`wrangler.jsonc`](wrangler.jsonc) declares `assets.directory` only, with no `main` entry and `workers_dev: false`), **every request is served directly as unmetered free static assets on Cloudflare's Free plan** ($0/month, unlimited static requests and bandwidth, global CDN, automatic HTTPS).

- **Production site**: `https://thorch.org` (custom domain bound via [`wrangler.jsonc`](wrangler.jsonc); `www.thorch.org` redirects `301` to `https://thorch.org`)
- **Automated deploys**: Every push to `main` builds, verifies links, and deploys `./dist` via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) using a narrowly scoped `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` stored in repository secrets.
- **Manual deploy** *(optional)*:

```bash
npx wrangler login
npm run cf:deploy
```

## Project Layout

```text
├── astro.config.mjs         # Starlight config, site URL (thorch.org), and sidebar
├── wrangler.jsonc           # Cloudflare Workers Static Assets config (pure static ./dist)
├── public/
│   ├── favicon.svg          # Thorch flame favicon
│   ├── _headers             # Security and immutable cache headers for Cloudflare
│   └── robots.txt           # Sitemap pointer
├── scripts/
│   └── verify-links.mjs     # Post-build HTML and internal link verifier
└── src/
    ├── assets/              # Thorch SVG brand mark and hero artwork
    ├── content/docs/        # Markdown / MDX documentation pages
    └── styles/custom.css    # Thorch Slate Dark & Paper Light theme overrides
```

## License

GPL-2.0-or-later — see [`LICENSE`](LICENSE).
