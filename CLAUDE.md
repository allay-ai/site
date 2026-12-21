# Allay Site: notes for AI agents

The source of allay.chat: the front page of Allay (the AI helper for Minecraft servers), the two wikis rendered under `/wiki/`, the privacy policy, the terms, and the Worker in front of it all. README.md is for people, README.RU.md its Russian copy; change both together.

## Talking to the owner

- Reply in Russian, address the owner as «вы». Quotes «ёлочки», nested „лапки“, an em dash with spaces « — ».
- Code, comments, and commit messages are in English. Commits are short imperative one-liners, one change each: “Render wiki tables in their own scroll box”.
- Text on the site follows the owner's typography. English: curly quotes “…”, apostrophes ’, an en dash with spaces (“text – text”), never an em dash glued to the words or a hyphen as a dash (often a colon, a comma, or a full stop reads better than any dash), and no semicolon between clauses or sentences: a full stop, a comma, or a colon instead (a semicolon only separates list items that already hold commas). Russian: «ёлочки», « — », «вы» in lower case. Spanish: «comillas», “inglesas” inside them, «tú», numbers grouped only from five digits (2000, 10 000). Plain active sentences, no “seamless”, “robust”, “leverage”.

## Where the rules live

This file holds what every change needs. The rest lives where it's used:

| Where | What it holds |
|---|---|
| `.claude/rules/worker.md` | The Worker: routes, redirects, ranges, Spain's legal notice, headers, its own errors |
| `.claude/rules/wiki.md` | How the two wikis render on the site, their URLs, and refreshing them |
| `.claude/rules/minecraft-widgets.md` | The game's buttons, tabs, windows, and slots drawn from its textures |
| The wikis of allay-ai/server and allay-ai/minecraft | Every fact the site states about Allay, and what the legal pages follow |

Claude Code loads a rules file by itself when you open a file its `paths` name. Another agent reads it before working in that area.

## How it fits together

| Path | What it does |
|---|---|
| `src/i18n/` | Every text of the front page and the header and footer: `en.tsx`, `ru.tsx`, `es.tsx`, the `Copy` type that keeps them complete, and `locales.ts` |
| `src/data/pages.ts` | Every route's head: title, description, canonical, hreflang, and the sitemap's list |
| `src/data/plans.ts` | Prices, budgets, BYOK limits, and retention: copies of the backend's defaults. `soloOnSale` shows or hides the Solo plans, following the backend's `SOLO_PLANS` |
| `src/data/site.ts` | Every outside address, Allay's builds by platform (the Fabric and NeoForge mods once they ship), and the stores (Hangar, CurseForge; Modrinth once its review ends) |
| `src/components/home/` | The front page's sections; the hero plays the plugin's own capture (`public/shots/<locale>/status.mp4`) with a pause button |
| `src/components/gallery/` | `/gallery/` in each language (`GalleryPage`, the header's “Media”): every capture of `public/shots/<locale>/` on a strip that slides one at a time, the game's arrows and the keyboard turning it, thumbnails under it. The front page keeps the best: the recordings one under another, two stills, and a button to the rest |
| `src/pages/` | The routes: `HomePage`, `GalleryPage`, `WikiPage`, `PrivacyPage`, `TermsPage`, `NotFoundPage`, `ErrorPage` |
| `src/wiki/content.ts` | The rendered wiki: the index, and each page's HTML as its own chunk |
| `tools/content.mjs` | Fetches both wikis into `.content/`, renders them into `src/generated/`, takes the front page's compose files from the wikis, and asks GitHub for the newest releases |
| `tools/prerender.mjs` | Writes `dist/<path>/index.html` for every page, `404.html`, `sitemap.xml`, and `wiki-version.json` |
| `worker/index.ts` | Passes `/api/*`, `/admin`, `/admin/*`, `/panel`, and `/panel/*` to `ORIGIN` (the server control panel is allay-ai/server's, since 7.0), sends an older plugin's pay link `/pay/<code>/` (and under `/ru/`, `/es/`) to `/panel/enter#claim=<code>` with `no-store` and `no-referrer` (`payTarget`), and serves `/download/allay-<platform>[-X.Y.Z].jar` from the GitHub release itself, since itzg's downloader refuses GitHub's redirect (itzg/mc-image-helper#913); tests in `worker/index.test.ts` |
| `public/_headers` | CSP, HSTS, and the other security headers of every static file |

## Rules that keep it working

- Use pnpm through Corepack, as `packageManager` pins it, and Biome for lint and format; never ESLint or Prettier. One `*.module.less` per component; global classes only in `src/styles/global.less`; colors only as the variables in `tokens.less`, defined for both themes in `global.less`.
- Every path ends in a slash. A new route goes into `src/routes.tsx` and `src/data/pages.ts`; without the second it gets no head, no prerendered file, and no sitemap entry.
- Never read `window`, storage, `Intl`, or the clock while rendering: the first render must match the prerendered HTML. Numbers go through `src/i18n/format.ts`, not `toLocaleString`.
- The CSP allows scripts, styles, and fonts from the site only: no inline `<script>`, no `style=` attribute, no `data:` font, no CDN. `public/theme.js` sets the theme before paint for that reason, and Vite never inlines fonts (`vite.config.ts`).
- The site stays cookie-free and without analytics. Anything that would change that, or keep data in the Worker (Workers Logs included), changes `src/pages/PrivacyPage.tsx` in the same piece of work, and needs the owner's yes.
- Never state a feature, number, price, or testimonial that the plugin's or the backend's README, wiki, or code doesn't back. Prices and limits live in `src/data/plans.ts`; when allay-ai/server changes `PLAN_*` or `BYOK_*` defaults, change them there.
- The `[[…]]` fields on the legal pages are the owner's identity. Never fill them with guesses; the owner writes them in.
- The legal pages describe what allay-ai/server keeps. When its retention, processors, or data change (its wiki's “Security and privacy” and “Memory and traces”), change the privacy policy too.
- Raw HTML in a wiki shows as text, since allay.chat shares its origin with the admin panel: keep it that way (`.claude/rules/wiki.md`).
- Spain's legal notice lives only in the Worker secret `LEGAL_NOTICE`, and the Worker's own `502` stays plain text so the plugin retries it (`.claude/rules/worker.md`).

## Checking a change

1. `pnpm lint`, `pnpm test`, and `pnpm build`. Read the build's wiki warnings.
2. `npx --yes wrangler@4.176.0 dev --port 8799` serves `dist/` with `public/_headers` and the Worker. With a backend of your own, add `--var ORIGIN:http://127.0.0.1:3000`; `curl -N -X POST localhost:8799/api/v2/chat …` should print events as they come. The Worker sends `X-Forwarded-Host: allay.chat` there (the route's host), so give the backend `PUBLIC_URL=http://localhost:8799` for the panels' Origin check. Production sends `/api/*`, `/admin`, `/panel`, and their subpaths past the Worker (`.claude/rules/worker.md`).
3. In a headless browser (Playwright with `channel: "chrome"`), open every page of `dist/sitemap.xml` and a missing one, at 1280 px and 360 px, light and dark: no console errors (a CSP violation is one), and `document.documentElement.scrollWidth` never above `clientWidth`.

## Deploying

- The “build” workflow deploys on every push to `main` and when a wiki moved, with the secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Cloudflare builds nothing; what ships is what CI built.
- By hand: `pnpm build && pnpm run deploy` (`pnpm deploy` alone is pnpm's own command).
- Keep the Worker's name `allay-site`; another name deploys a second Worker nobody routes to.
- To roll back: `npx --yes wrangler@4.176.0 deployments list`, then `npx --yes wrangler@4.176.0 rollback <version-id> --message "…"`. The switch is instant; the next push to `main` deploys again.

## Versions

For `/update-deps`: packages in `package.json` (exact versions, locked in `pnpm-lock.yaml`), pnpm in `packageManager`, wrangler and Playwright in the `package.json` scripts and the workflow, the actions in `.github/workflows/`, and `compatibility_date` in `wrangler.jsonc`. The site has no Minecraft version of its own; the one it names (26.3, Java 25) follows the plugin's README.
