---
canDie: true
hasScore: true
rewards: true
notApplicable:
  stats: "Juego cliente sin servidor propio: no hay backend con BLOXITY_REPORT_TOKEN; los kills se reportan al portal desde el cliente via leaderboard.submit."
  store: "El juego no vende articulos por Gems."
  badges: "El juego no otorga ribbons/badges."
---

# BLOXITY_CODE_METADATA — Lucha Libre: Cielo y Ciudad

Metadata de integracion con el SDK de Boxity.io (`window.Legion.SDK`).

## Decisiones declaradas

- **canDie: true** — El jugador puede morir (vida a 0 por disparos, melee o explosiones).
  Al morir se usa el death screen oficial de Boxity: `deathScreen.show()` + overlay rojo
  propio CENTRADO + anuncio interstitial. El respawn SOLO ocurre cuando
  `deathScreen.respawn()` retorna true (countdown 4,3,2,1,0 via `deathScreen.onCountdown`)   
  o instantaneo por `player.onRespawnRequest` / 'respawn_request' via `player.onEvent`.
  Nunca hay respawn automatico por timer; al abrir el menu/podio se llama
  `deathScreen.hide()` sin respawner.
- **hasScore: true** — Tabla de clasificacion de bajas: `leaderboard.define([{ id: 'kills',
  label: 'Bajas', order: 'desc', mode: 'best', format: 'number', reset: 'weekly' }])` y
  `leaderboard.submit('kills', kills)` en cada baja y al terminar la ronda.
- **rewards: true** — Anuncio recompensado opcional en las tiendas del lobby
  (`ads.isAvailable()` + `ads.showRewarded('shop-bonus')` -> +$250 al completarse).

## Integracion

- Init unico: `Legion.SDK.init({ gameSlug: 'lucha-libre' })` (una sola vez, guard `sdkInited`).
- Entorno leido de la plataforma: `Legion.SDK.environment()` + `onEnvironmentChanged`.
- Identidad: `auth.getUser()` + `auth.onUserChanged` + `auth.getGuest()`; sin botones de
  login/logout propios.
- Ciclo de juego: `game.loadingEnd()`, `game.gameplayStart()`, `game.gameplayStop()` y
  `game.gameplayEnd()` al salir; Escape abre el menu del portal (`portal.showMenu(true)`,
  `portal.reportEscape()`), libera el pointer lock y lo reactiva al volver
  ('pointer_lock_changed' via `player.onEvent`).
- Ajustes del portal en tiempo real: `settings.listen('master_volume' | 'music_volume' |
  'graphics_quality' | 'camera_sensitivity', cb)` + `settings.triggerAll()`.
- Avatar oficial: `avatar.getEquipped()`, `getAccessorySlots()`, `getAccessoryUrls()`,
  `getSkinTextureUrl()` / `getSkinTextureUrlFor(equipped)`, `getProportions()`,
  `getCharacterFor(equipped)`, `onAvatarChanged()`, `characterAccessoryMatrix()`.
- Emotes: `game.registerFeature('emotes')` EN EL BOOT (justo tras init, namespace
  `Legion.SDK.game`) + `player.onEvent` manejando 'play_emote'.
- Platform UI: `ui.onReservedAreasChange(areas => ...)` aparta el HUD, el minimapa y el
  boton de bots de las areas reservadas (toolbar top-left + chat feed) en cualquier
  tamano de pantalla; safe-area insets con `env(safe-area-inset-*)`.
- Anuncios: `ads.declareScreens({ menu, gameplay, panel, results })`, `ads.screen(...)` al
  abrir cada pantalla, `ads.onBreakStart/onBreakEnd` pausan el juego y silencian el audio,
  `ads.showInterstitial()` en la pantalla de muerte.
- Movil: controles tactiles (joystick + botones) y safe-area insets con
  `env(safe-area-inset-*)` para que el HUD no quede bajo la toolbar de Boxity.

## Notas

- El cliente vive en `client/` (Vite + Three.js). Build: `npm run build` desde `client/`
  (salida en `client/dist`).
- Sin servidor propio: estadisticas de servidor (BLOXITY_REPORT_TOKEN) no aplicables.
