# LautaDo

An independent, community-operated lost-and-found project for the PSIT Kanpur community.

> **Current status:** frontend scaffold only. Reporting, accounts, matching, claims, messaging, moderation, and handover workflows have not been implemented. LautaDo is not an official PSIT service.

## Stack

- React 19
- TypeScript 7
- Vite 8
- Cloudflare Pages (static hosting)
- Node.js 22.23.4 for local and Pages builds

The app is intentionally a static frontend at this stage. No backend credentials or environment variables are required to build it.

## Local development

Requirements: Node.js 22.23.4 (or a compatible Vite-supported version) and npm.

```bash
npm install
npm run dev
```

Useful commands:

```bash
npm run build   # Type-check and create the production build in dist/
npm run lint    # Run Oxlint
npm run preview # Preview the production build locally
```

## Cloudflare Pages

Connect this GitHub repository to Cloudflare Pages using **Git integration**.

| Setting | Value |
| --- | --- |
| Framework preset | React (Vite) |
| Production branch | `main` |
| Root directory | Repository root (leave blank/default) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js | Read from the root `.nvmrc` file |

No Pages Functions, Workers, Wrangler configuration, custom build workflow, or paid add-on is needed for this static frontend.

### Pull-request previews

After the repository is connected through Cloudflare Pages Git integration:

1. Push a branch and open a pull request targeting `main`.
2. Cloudflare Pages builds the branch and publishes a preview deployment.
3. The preview URL and deployment status are surfaced in the pull request.
4. New commits to that branch update its preview.
5. Merging into `main` triggers the production deployment.

Cloudflare does not create automatic Pages previews for pull requests originating from forked repositories.

### Single-page application routing

Keep the root build output free of a top-level `404.html` unless a custom 404 response is deliberately needed. Cloudflare Pages then falls back to the root `index.html` for unmatched paths, allowing a future client-side router to handle them.

## Project documentation

- [Project plan](PLAN.md)
- [Stack decision record](docs/decisions/0001-zero-cost-stack.md)
- [Project agent guidance](AGENTS.md)
- [Item safety, privacy, and retention policy (draft)](docs/policies/item-safety-privacy-retention.md)
