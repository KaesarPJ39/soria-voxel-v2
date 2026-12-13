# Soria Voxel V2 - Art Bible / Style Guide

## Visual thesis
"A cold field remembering a warm machine." Faceted low-poly forms, a single
amber energy source, mint UI accents, deep teal shadows.

## Palette
| Role | Hex | Usage |
|---|---|---|
| Void / shadow | `#071016` | Background, UI base |
| Ground | `#1D2D2E` | Terrain |
| Structure | `#38514A` | Buildings, gates |
| Mint | `#7CF0D4` | UI, relay rings, safe glow |
| Amber | `#FFC46B` | Relay core, shard accents, objective |
| Warm interior | `#FFA64D` | Workshop light only |
| Ink | `#E8F7F3` | Primary text |
| Muted | `#89A6A3` | Secondary text |

## Light
- One warm key (sun or interior lamp), cool hemisphere fill, amber relay point.
- Long, soft shadows. Night is deep blue, never black.
- Fog density <= 0.007 and never used to hide missing geometry.

## Scale
- Character 1.75 m, eye 1.62 m, door 2.2 m minimum, arch 4.5 m.
- Plaza radius 10 m, workshop 11 x 9 m footprint, grove gate 7.5 m wide.
- Camera eye target 1.28 m in third person; FOV 62, sprint 67.

## UI
- Compact technical overlay, 1 px hairlines, subtle blur.
- Uppercase 9-10 px labels, 11-14 px body, high contrast.
- No pure black or pure white surfaces. Touch targets >= 44 px.

## Reference shots
Capture and store in `docs/art-bible/` when art direction changes:
title composition, plaza wide, workshop interior, grove gate at dusk.
