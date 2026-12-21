---
paths:
  - "tools/content.mjs"
  - "src/wiki/**"
  - "src/pages/WikiPage*"
  - "src/generated/**"
---

# The wiki on the site

- The wikis are the source; never edit their text here. `tools/content.mjs` renders them: GitHub's anchors (github-slugger), links between pages and between the two books kept on the site, Prism for code, wide tables in a scroll box. Raw HTML in a wiki shows as text: allay.chat shares its origin with the admin panel, so a script from a wiki could act as a signed-in admin. Keep it that way.
- `/wiki/` is allay-ai/server's wiki and `/wiki/plugin/` allay-ai/minecraft's. A page's URL is its name in lower case: `Self-hosting-with-Docker` is `/wiki/self-hosting-with-docker/`. A server page named “Plugin” would collide, and the build refuses it.
- The build prints a warning for a link to a page or an anchor that doesn't exist. Read them after `pnpm build`; fix them in the wiki.
- To refresh: `pnpm content` locally; on the site, the “build” workflow checks every hour and deploys only when a wiki moved, or `gh workflow run build.yml -R allay-ai/site` at once. To preview a wiki change before pushing it, point `WIKI_SERVER_DIR` or `WIKI_PLUGIN_DIR` at a local clone.
- Wiki pushes start no workflow here. For an instant refresh, a workflow in allay-ai/server and allay-ai/minecraft can run on `gollum` and call `gh workflow run build.yml -R allay-ai/site` with a token that may (the family's `FAMILY_ACTIONS_TOKEN`).
