## Deployment

The site runs on **Cloudflare Workers Static Assets**, not GitHub Pages. Two independent Workers are deployed from this repo:

- **`mcpwarp-io`** (root `wrangler.jsonc`, assets from `./dist`) — the main site, built by Astro and deployed by `.github/workflows/deploy.yml` on every push to `main` (except changes under `status/`).
- **`mcpwarp-status`** (`status/wrangler.jsonc`, assets from `status/`) — the hand-written status page, deployed by `.github/workflows/status.yml` only when `status/**` changes.

Both configs are live on their custom domains — `routes` points `mcpwarp-io` at `mcpwarp.io` and `mcpwarp-status` at `status.mcpwarp.io` — and `workers_dev`/`preview_urls` are `false` in both, so neither Worker is reachable on its `*.workers.dev` URL. `www.mcpwarp.io` is handled separately by a zone Single Redirect rule (see README → Deployment → Cutover history), not by a route.

### ⚠️ HARD RULE: status page changes are never left uncommitted
Any edit to `status/index.html` is a **public announcement**, not content work. It MUST be committed and pushed **in the same turn it is made**, staging only that file (`git add status/index.html`), regardless of the general "never commit until asked" rule — asking for a status update IS the instruction to publish it. An uncommitted status edit is worse than none: the live page keeps announcing stale information. This has happened twice on ankimcp.ai (a Nov 7 2026 "cancelled" notice sat uncommitted for a week while the public page still said "scheduled"). Before ending any turn, if `git status` shows that file modified, commit and push it.

### Updating the status page
Edit `status/index.html` (the "EDIT HERE" block near the top holds the current notice and its "Last updated" timestamp — templates for maintenance/incident notices are inline as HTML comments), commit, and push — the `status.yml` workflow deploys it automatically. The page is a manually-posted announcements page, not a live monitoring dashboard — there's no per-component status list. To deploy it locally instead: `npx wrangler deploy -c status/wrangler.jsonc`.
