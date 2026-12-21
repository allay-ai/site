---
paths:
  - "worker/**"
  - "wrangler.jsonc"
  - "public/_headers"
---

# The Worker

- `wrangler.jsonc`: the Worker `allay-site` on the route `allay.chat/*`; `run_worker_first` sends every path but the assets to the script. `isBackendPath` in `worker/index.ts` picks the backend's (`/api/*`, `/admin`, `/admin/*`, `/panel`, `/panel/*`); everything else is a page from `dist/`, to which the Worker adds Spain's legal notice for visitors from Spain.
- `localeRedirect` sends a visit to `/` from outside the site (`Sec-Fetch-Site` and `Referer` tell) to `/ru/` or `/es/` by `cf-ipcountry` (`countryLocales`; Ukraine is left out on purpose), as a `302` that no cache keeps. A move inside the site never redirects, so the switcher's English still works. The privacy policy's “This website” says so.
- `withRange` answers byte ranges of the videos with `206`: Safari asks for ranges and stops a looping video when it gets the whole file, and the static assets answer whole files.
- Spain's legal notice (LSSI Art. 10: name, NIE, address, email) lives only in the Worker secret `LEGAL_NOTICE`, never in the repository or `dist/`. With it set, pages vary by `cf-ipcountry` and are `private, no-cache`; without it, nobody sees a notice.
- It streams requests and answers through without reading them, so the chat's SSE arrives token by token. It strips hop-by-hop headers, sets `X-Forwarded-For` and `X-Real-IP` from `CF-Connecting-IP` (dropping what a client sent), and `X-Forwarded-Host`/`-Proto`. The backend trusts them through its `TRUSTED_PROXIES` and `CLIENT_IP_HEADER` settings.
- Its own answers: a plain-text `502` when the origin is unreachable or Cloudflare reports 520–530. The plugin retries a bodiless 502–504 (`Retry.kt` in allay-ai/minecraft); never turn that into JSON, or the plugin stops retrying. The backend's own errors pass untouched.
- `ORIGIN` must not be covered by any Worker route, or requests loop.
