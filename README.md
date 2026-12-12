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

## Hosting on Cloudflare ($0 / month)

Because this project outputs pure static files into `./dist` with no server runtime or Worker script (`wrangler.jsonc` declares `assets.directory` only, with no `main` entry), **every request is served directly as unmetered free static assets on Cloudflare's Free plan** ($0/month, unlimited static requests and bandwidth, global CDN, automatic HTTPS).

### Option 1: Cloudflare Git Integration (Recommended — zero secrets to manage)

1. In the Cloudflare Dashboard, go to **Workers & Pages → Create → Workers → Import a repository** (or **Pages → Connect to Git**).
2. Select `thorch-os/docs` (private repositories are supported on the Free plan).
3. Configure the build settings:
   - **Build command**: `npm run build`
   - **Deploy command** *(Workers Builds)*: `npx wrangler deploy` (uses [`wrangler.jsonc`](wrangler.jsonc))
   - **Build output directory** *(if using Cloudflare Pages)*: `dist`
4. Under **Settings → Domains & Routes**, add your custom domain `thorch.org` (and optionally redirect `www.thorch.org` → `thorch.org` via a Cloudflare Redirect Rule).

Every push to `main` automatically rebuilds and publishes `thorch.org`, and every pull request gets an automatic preview URL.

### Option 2: Deploy from CLI or GitHub Actions

To deploy manually from your machine:

```bash
npx wrangler login
npm run cf:deploy
```

To deploy via GitHub Actions instead of Cloudflare's Git integration, add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` to GitHub repository secrets and enable the `push` trigger in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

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
