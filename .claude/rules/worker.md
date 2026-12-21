---
paths:
  - "worker/**"
  - "wrangler.jsonc"
  - "public/_headers"
---

# The Worker

- `wrangler.jsonc`: the Worker `allay-site` on the route `allay.chat/*`; `run_worker_first` sends every path but the assets to the script. `isBackendPath` in `worker/index.ts` picks the backend's (`/api`, `/api/*`, `/admin`, `/admin/*`, `/panel`, `/panel/*`); everything else is a page from `dist/`, to which the Worker adds Spain's legal notice for visitors from Spain.
- **Production differs from `wrangler dev`.** The zone has routes without a Worker for `allay.chat/api/*`, `allay.chat/admin*`, and `allay.chat/panel*` (MairwunNx/infrastructure, `cloudflare.toml`): those go straight to the tunnel, and only `/api` itself reaches the Worker as a backend path. Their `*` also takes `/administration` and `/panels/`, which the backend answers in production and the site under `wrangler dev`. Under `wrangler dev` every backend path runs the proxy. The audit's table of paths, both ways, is the Backlog document of TASK-17.
- Cloudflare normalizes incoming URLs before routes and the Worker: `//api/health` and `/%61pi/health` are `/api/health`. `normalizedPath` does the same, so `wrangler dev` routes them as production does.
- `localeRedirect` sends a visit to `/` from outside the site (`Sec-Fetch-Site` and `Referer` tell) to `/ru/` or `/es/` by `cf-ipcountry` (`countryLocales`; Ukraine is left out on purpose), as a `302` that no cache keeps. A move inside the site never redirects, so the switcher's English still works. The privacy policy's “This website” says so.
- `withRange` answers byte ranges of the videos with `206`: Safari asks for ranges and stops a looping video when it gets the whole file, and the static assets answer whole files. It reads one of the site's own videos whole (up to about 9 MB), and only for GET: a HEAD or several ranges get the whole answer, a backwards or empty range `416`.
- Spain's legal notice (LSSI Art. 10: name, NIE, address, email) lives only in the Worker secret `LEGAL_NOTICE`, never in the repository or `dist/`. With it set, pages vary by `cf-ipcountry` and are `private, no-cache`; without it, nobody sees a notice.
- It streams requests and answers through without reading them, so the chat's SSE arrives token by token. It strips hop-by-hop headers, sets `X-Forwarded-For` and `X-Real-IP` from `CF-Connecting-IP` (dropping what a client sent), sets `X-Forwarded-Host`/`-Proto`, and drops a client's `X-Forwarded-Prefix` and `Forwarded`. It rewrites a `Location` only when it names `ORIGIN` itself. The backend trusts the forwarding headers through its `TRUSTED_PROXIES` and `CLIENT_IP_HEADER` settings. Under `wrangler dev` a client's own `CF-Connecting-IP` counts, since no Cloudflare edge replaces it.
- Its own answers: a plain-text `502` when the origin is unreachable or Cloudflare reports 520–530. The plugin retries a bodiless 502–504 (`Retry.kt` in allay-ai/minecraft); never turn that into JSON, or the plugin stops retrying. The backend's own errors pass untouched. These answers, the redirects, and the jars don't get `public/_headers`, which covers static files only.
- `ORIGIN` must not be covered by any Worker route, or requests loop. It must also reach the backend: `origin.allay.chat` falls to the zone's wildcard record today and answers `525`, so a backend path that reaches the Worker in production gets the plain `502`.
