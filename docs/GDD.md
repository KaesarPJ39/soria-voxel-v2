# Soria Voxel V2 - Game Design Document (living)

> **Status:** Draft v0.1 - Phase 0. This document is versioned with the game and
> must be reconciled with the implemented build every phase 3 and 5.
> **Slug:** `soria-voxel-v2`  
> **Template:** `web-single-html`  
> **Active skills:** core only  
> **Runner roles:** architect=`codex-astra-med`, builder=`codex-astra-med`, reviewer=`codex-astra-med-review`, doc_sync=`opencode-deepseek-1017`

## 1. Vision
Demo rápida y jugable en estilo Voxel World ambientada en una versión miniaturizada pero inmediatamente reconocible de la ciudad de Soria en otoño dorado. El jugador aparece en el puente medieval de piedra sobre el río Duero y puede pasear a pie \(y conducir bicicleta o coche clásico\), entrar en edificios transitables sin cortes a negro y explorar 4 zonas icónicas conectadas a escala coherente: 1\) Margen del río Duero con álamos dorados y la Ermita de San Saturio incrustada en la roca sobre el agua, 2\) Claustro al aire libre de los Arcos de San Juan de Duero con arcos entrelazados, 3\) Plaza Mayor con soportales de piedra, fuente central, torre del reloj y taberna castellana transitable, 4\) Alameda de Cervantes \(La Dehesa\) con paseantes. Usa imported.voxel-world como barra de calidad visual y consulta las referencias en docs/art-bible/. Prioriza luz cálida de atardecer otoñal, ciclo día/noche, controles TPS/FPS nítidos sin invertir, Demo Mode \(F9\) con teletransporte directo y cumplimiento estricto de window.\_\_STUDIO\_\_.

**Elevator pitch:** Soria Voxel V2 is a compact, immediately playable 3D web demo
about reading a strange landscape, recovering three relay shards, and bringing
a broken place back to life.

**Player fantasy:** You are the field engineer who can fix the impossible with
their own hands.

## 2. Design pillars
1. **Walk in, understand in ten seconds.** The relay is the landmark; shards are
   visible from the plaza; controls appear in the HUD.
2. **A complete loop, not a tech demo.** Explore, recover, return, transform.
3. **Every surface is inspectable.** Demo Mode and the real wiki expose every
   item, character, location and mechanic.
4. **No wasted movement.** Sprint, readable distances, one compact map.

## 3. Core loop
```
SPAWN -> read the relay -> spot a shard -> traverse (sprint/jump)
      -> recover shard (E) -> repeat x3 -> return -> restore relay -> win
      -> free explore / F9 showcase
```
Target session: 2-4 minutes. No grind, no currency, no failure state that
blocks the demo.

## 4. Controls
| Input | Action |
|---|---|
| WASD / arrows | Move |
| Mouse | Look (Pointer Lock, non-inverted) |
| Shift | Sprint |
| Space | Jump |
| E | Interact / recover / restore |
| V | Toggle FPS/TPS |
| F9 | Demo / Showcase mode |
| Esc | Release mouse / close focus |

Mouse sensitivity: slider in HUD (0.0005-0.006), persisted to localStorage.
Touch: directional pad + drag-look + interact/demo buttons.

## 5. World and scale
- **Relay Plaza** (0, 0): social core, 10 m platform, central relay.
- **Workshop** (-14, 7): warm interior, 2.4 m door, workbench, crates.
- **Grove Gate** (15, -12): luminous arch, 4.5 m tall, wind-bent grove.
- Character height 1.75 m; eye height 1.62 m; door clearance >= 2.2 m.

## 6. Content inventory (must remain real)
| Group | Initial entities |
|---|---|
| Items | Amber Shard, Tide Shard, Ember Shard |
| Characters | Keeper Lyra, Scout Rhen |
| Locations | Relay Plaza, Workshop, Grove Gate |
| Quests | Restore the Aether Relay |
| Mechanics | Living Day/Night, Pulse Sprint, F9 Showcase |

The source of truth is `window.__STUDIO__.exportCatalog()`; `state/wiki.json`
is generated from it after every audit. Do not add entities here that are not
implemented in the engine.

## 7. Art direction
See `docs/art-bible/style-guide.md`. Cold teal field, warm amber relay, mint
UI accent. Low-poly faceted forms, long shadows, restrained fog. The relay is
the only strong amber source; the grove is the only saturated green source.

## 8. Technical contract
- Three.js/WebGL, devicePixelRatio capped at 2, responsive layout.
- No console errors; headless Chromium must render without a gesture.
- `window.__STUDIO__` implements listSpots, goToSpot, setTimeOfDay, setFrozen,
  unlockDemoMode, exportCatalog, focusEntity, resetView, getMetrics.
- Dev audit command: `node studio/bin/studio.mjs audit .`.

## 9. Production gate
`skills/_core/production-gate.md` is mandatory: real captures, complete wiki,
0 errors, target score, tag `v1.0.0`.

## 10. Open design questions
- Which additional shard mechanic creates the best 30-second decision?
- Can the workshop interior host a second quest without diluting the loop?
- Does the grove need a visible destination beyond the gate?

## Changelog
- v0.1 - initial studio scaffold; vision, loop, scale, entity baseline.
