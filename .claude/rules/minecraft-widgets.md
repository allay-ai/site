---
paths:
  - "src/**/*.less"
  - "src/styles/**"
  - "src/components/**"
  - "public/mc/**"
---

# Minecraft's widgets on the site

- Minecraft's own widgets come from its textures in `public/mc/`, copied from the client jar (`~/.gradle/caches/neoformruntime/artifacts/minecraft_26.3_client.jar`, `assets/minecraft/textures/`): the button, the tab, the window (`popup/background`), and the slot, as minecraft.mairwunnx.com draws them. `tokens.less` draws them as the mixins `.mc-button()`, `.mc-button-chosen()`, `.mc-icon-button()`, `.mc-window()`, `.mc-tab()`, `.mc-slot()`, nine-sliced as each `.mcmeta` says, at GUI scale 2 (1.5 on a phone), with the game's font and its drop shadow on the text. The footer credits Mojang Studios for them; keep that line when adding a texture.
