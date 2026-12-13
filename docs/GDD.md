# Soria Voxel V2 · Diseño vivo v1.1

Fase 4 · conciliación documento↔motor · `soria-voxel-v2` · `web-single-html` · `game/index.html`

Auditoría de referencia: `round_03` del 13 dic 2026, 01:01 UTC. Cero errores de consola,
página, peticiones y API; cinco destinos recorridos; once fichas capturadas; lienzo
1440 × 900; 239 fps en la métrica final y 29 draw calls. El inventario sale de
`window.__STUDIO__.exportCatalog()`; este documento no aporta fichas.

## Cómo leer este documento

Toda afirmación lleva estado. La versión anterior describía el alcance completo como si
existiera; ahora el diseño separa lo que el motor hace hoy de lo que sigue pendiente.

| Marca | Significado |
|---|---|
| **Implementado** | Presente en `game/index.html` y verificado por auditoría con captura real |
| **Parcial** | Existe la mecánica, pero falta prueba o falta parte del alcance |
| **Futuro** | No existe en el motor. Se conserva como especificación para la hoja de ruta y no genera entradas de wiki |

## Estado verificado · `round_03`

| Grupo | Recuento real | Contenido | Capturas |
|---|---:|---|---:|
| items | 2 | Bicicleta y coche clásico | 2 |
| characters | 1 | El avatar del jugador, no un peatón | 1 |
| locations | 5 | Puente y las cuatro paradas del paseo | 5 |
| quests | 1 | «Paseo por Soria» con 4 visitas | 1 |
| mechanics | 2 | Cámara a pie y ciclo de luz | 2 |

Las once fichas tienen miniatura existente en
`state/captures/feat-soria-codex-v1/round_03/`. Las posiciones de los vehículos cambian al conducir.

| Grupo | id | Nombre | Datos reales | Captura |
|---|---|---|---|---|
| items | `bici` | Bicicleta | 8 m/s · x 1.4 · z 2.7 | [captura](../state/captures/feat-soria-codex-v1/round_03/wiki_items_bici.png) |
| items | `coche` | Coche clásico | 12 m/s · x -1.6 · z 49 | [captura](../state/captures/feat-soria-codex-v1/round_03/wiki_items_coche.png) |
| characters | `viajero` | Viajero | altura 1.75 · ojos 1.62 | [wiki_characters_viajero](../state/captures/feat-soria-codex-v1/round_03/wiki_characters_viajero.png) |
| locations | `puente` | Puente medieval | x 0 · z 4 | [wiki_locations_puente](../state/captures/feat-soria-codex-v1/round_03/wiki_locations_puente.png) |
| locations | `ribera` | Ribera del Duero | x 14 · z −27 | [wiki_locations_ribera](../state/captures/feat-soria-codex-v1/round_03/wiki_locations_ribera.png) |
| locations | `patio` | San Juan de Duero | x −39 · z −29 | [wiki_locations_patio](../state/captures/feat-soria-codex-v1/round_03/wiki_locations_patio.png) |
| locations | `plaza` | Plaza Mayor | x 0 · z 52 | [wiki_locations_plaza](../state/captures/feat-soria-codex-v1/round_03/wiki_locations_plaza.png) |
| locations | `alameda` | Alameda de Cervantes | x −55 · z 55 | [wiki_locations_alameda](../state/captures/feat-soria-codex-v1/round_03/wiki_locations_alameda.png) |
| quests | `paseo` | Paseo por Soria | visitas 0 · total 4 | [wiki_quests_paseo](../state/captures/feat-soria-codex-v1/round_03/wiki_quests_paseo.png) |
| mechanics | `vista` | Cámara a pie | vista TPS · sensibilidad 0.0022 | [wiki_mechanics_vista](../state/captures/feat-soria-codex-v1/round_03/wiki_mechanics_vista.png) |
| mechanics | `luz` | Luz del Duero | hora 18.09 · 12 min/día | [wiki_mechanics_luz](../state/captures/feat-soria-codex-v1/round_03/wiki_mechanics_luz.png) |

Sus descripciones de catálogo, literales: «Recorre Soria a pie con mochila y bufanda»,
«Cinco arcos de piedra sobre el Duero», «Mirador de la ermita de San Saturio», «Patio
abierto entre arcos de piedra», «Fuente y torre del reloj», «Paseo de álamos y bancos»,
«Visita los cuatro lugares en cualquier orden», «Alterna entre primera y tercera persona
con V», «El sol baja y se encienden los faroles».

## Visión y pilares

Desde el puente medieval, el jugador ve la ermita entre la roca y los álamos dorados. Puede
seguir la ribera, cruzar hacia los soportales o rodear la plaza. Una vuelta corta permite
reconocer Soria y deja libertad para quedarse hasta que se enciendan las farolas.

| Pilar | Estado | Lo que ya se puede comprobar |
|---|---|---|
| 1. Orientarse por la arquitectura | **Implementado** | El HUD nombra la parada pendiente más cercana, marca su rumbo con una flecha y da la distancia en metros. Desde el puente se distinguen torre, arcos y copas |
| 2. Recorrer un espacio continuo | **Implementado** | Las cinco zonas viven en una sola escena, sin cargas ni fundidos. Escala de 1 m, vóxel de 0,25 m |
| 3. Ver pasar la tarde | **Parcial** | Ciclo real de 12 min por día con faroles y ventanas al anochecer, ondas y hojas en movimiento. Faltan paseantes; la fuente es geometría estática y la captura de la plaza la oculta tras el avatar |
| 4. Acceso inmediato | **Parcial** | Portada con vista aérea, inicio a pie y F9 sin requisitos. La bicicleta espera en el puente y el coche en la plaza |

## Vuelta de descubrimiento (implementada)

Arranque en portada aérea; «Iniciar paseo» o Intro colocan al jugador en tercera persona
sobre el puente, mirando por la calzada libre. El HUD propone «Visita los cuatro lugares ·
0/4», señala la parada pendiente más cercana y muestra el reloj de juego. El puente es el
origen y no suma visita: el contador cuenta solo `ribera`, `patio`, `plaza` y `alameda`.

| Tramo | Distancia en línea recta | Dónde cuenta la visita |
|---|---:|---|
| Puente → ribera del Duero | 34 m | Mirador frente a San Saturio |
| Ribera → San Juan de Duero | 53 m | Patio abierto entre los arcos |
| San Juan → Plaza Mayor, de vuelta por el puente | 90 m | Borde de la fuente |
| Plaza → Alameda de Cervantes | 55 m | Paseo arbolado con bancos |

Total 232 m de recorrido mínimo; la hoja de ruta admite 240 m ±15 %. Las distancias se
calculan con las coordenadas reales del catálogo, no con medidas de pasillo.

**Registro de visitas.** Una parada cuenta cuando el jugador está a menos de 4 m de su
centro, apoyado en el suelo y a pie. Cualquier orden vale y cada parada se registra una sola
vez. Llegar por F9 no acredita la visita: hay que alejarse 4 m y volver andando.

**Cierre.** El HUD pasa a «Paseo completo · 4/4», aparece el botón «Repetir» y la
indicación muestra «Sigue explorando». Repetir devuelve al puente y limpia las visitas. Sin
cronómetro ni penalización.

**Prueba táctil a 390 × 844 (ronda 4).** En Chrome con entrada táctil emulada, la ruta a pie llegó a [4/4](../state/captures/feat-soria-codex-v1/round_04/touch/finish.png) en 47,16 s sin teclado ni F9. [Repetir](../state/captures/feat-soria-codex-v1/round_04/touch/replay.png) devolvió al viajero y a los vehículos a sus posiciones iniciales. La prueba usa coordenadas para orientar la palanca. Queda pendiente medir el tiempo de una persona sin ayuda.

Ejecutar `node tools/touch-round-03.cjs` desde la raíz para comprobar el recorrido, los botones de 44 px o más, el ancho de la pantalla y la vuelta desde F9 en [bicicleta](../state/captures/feat-soria-codex-v1/round_04/touch/bike-demo.png) y [coche](../state/captures/feat-soria-codex-v1/round_04/touch/car-demo.png).

## Controles y escala (implementados)

| Entrada | Respuesta real |
|---|---|
| WASD o flechas | Caminar respecto a la cámara a 3 m/s |
| Clic en escena y ratón | Pointer Lock sin arrastre, ejes no invertidos |
| Mayús | Correr a 6 m/s |
| Espacio | Saltar; el aterrizaje comprime el avatar 0,18 s |
| V o botón TPS/FPS | Alternar primera y tercera persona |
| Esc | Liberar el puntero y cerrar la visita o el encuadre |
| F9 o «Visita guiada» | Abrir o cerrar la lista del catálogo vivo |
| Intro | Iniciar el paseo desde la portada |
| Táctil | Palanca izquierda, arrastre derecho y botones Correr, Saltar, TPS y F9 |

Con E o el botón de proximidad se monta y se baja. La palanca o WASD controlan avance, marcha atrás y giro. Espacio o Frenar detienen el vehículo. El coche se limita al tramo entre la plaza y la cabecera del puente. Solo cuentan las visitas a pie. F9 pausa el paseo
y, al cerrar, restituye cámara y posición sin alterar el contador de visitas. La sensibilidad
va de 0,0005 a 0,006 rad/px en pasos de 0,0001, arranca en 0,0022 y persiste en
`localStorage` con la clave `soria.sensitivity`. El movimiento funciona antes de capturar el
puntero.

| Medida | Valor real |
|---|---|
| Unidad | 1 m; vóxel y terreno de 0,25 m |
| Persona y ojos | 1,75 m y 1,62 m |
| Altura de escalón | 0,25 m (un vóxel) |
| TPS | Brazo de 3,5 m, FOV 62°, retroceso inmediato ante paredes |
| Dinteles | Los arcos de soportales y claustro dejan 3,3 m libres en el centro; no hay puertas de interior |

Los pretiles del puente y los bordes del terreno tienen colisión, y si el cuerpo cae bajo el
suelo vuelve a la última posición segura apoyada. Quedan sin implementar las puertas de
1,25 × 2,25 m, los pasamanos de 0,95 m y los muebles de 0,45/0,75 m: no hay interiores
donde colocarlos.

## Alcance no implementado (futuro)

Se conserva como diseño, pero no debe leerse como inventario ni citarse en la wiki.

| Función | Situación real | Hito |
|---|---|---|
| Taberna bajo los soportales | Sin geometría, sin umbral y sin entrada en el catálogo | `m4_interiors` |
| Zaguán de San Saturio | La ermita es fachada exterior; no hay interior transitable | `m4_interiors` |
| Paseantes | `characters` contiene solo el avatar del jugador; ningún NPC se mueve | `m4_park` |
| Arcos entrelazados del claustro | San Juan usa arcos de medio punto repetidos | `m4_cloister` |
| Iluminación de interiores | No hay interiores iluminados que comparar a 12, 18 y 22 h | `m4_light` |

F9 ya lista todos los grupos con entradas reales; cuando existan interiores
aparecerán sin cambiar la API.

## Dirección de arte

[Guía visual](art-bible/style-guide.md) basada en las seis referencias locales. Piedra miel,
teja, hierro y madera oscura contra agua verde azulada.

**Implementado y visible en capturas.** Arranque a las 18 h de juego con sol bajo y sombras
largas, ciclo continuo de 12 minutos por día, faroles y ventanas encendidos al anochecer,
álamos dorados, hojas en movimiento, ondas en la ribera y HUD en tinta y marfil.

**Atmósfera de la ronda 4.** El Duero refleja el puente, el cielo y las nubes con una cámara
especular y ondas animadas. Las riberas giran entre árboles y lomas escalonadas. Comparar
el puente [a mediodía](../state/captures/feat-soria-codex-v1/round_04/light/12.png),
[al atardecer](../state/captures/feat-soria-codex-v1/round_04/light/18.png) y
[de noche](../state/captures/feat-soria-codex-v1/round_04/light/22.png).
La visita guiada muestra el estado y la velocidad máxima en km/h de cada vehículo.
Las coordenadas se conservan en el catálogo y se omiten en pantalla.

**Pendiente.** Huecos iluminados de la taberna y paseantes que se crucen. San Juan, la ermita y la plaza
comparten todavía tratamientos de ventana repetidos.

## Contrato de ejecución

La nota abierta fija `game/index.html` como único destino de edición del juego dentro del
proyecto. Usar Windows y Node. El núcleo de `scaffold/01-core.js`, `02-voxel.js` y
`03-render.js` está integrado con mallado greedy, oclusión ambiental, colisiones y LOD.
`three.module.min.js` se sirve local: sin CDN ni rutas de desarrollo.

| API estable | Comportamiento real en `round_03` |
|---|---|
| listSpots(), goToSpot(name) | Cinco nombres estables; mover devuelve true, nombre desconocido false |
| setTimeOfDay(hour), setFrozen(bool), unlockDemoMode() | Booleanos; horas 0–23; congelar detiene movimiento, tiempo y simulación manteniendo el render; F9 queda habilitado |
| exportCatalog() | Cinco arrays con id, name, description y stats reales; dos vehículos en `items`; `location` nulo |
| focusEntity(group,id), resetView() | Encuadra la entidad con una pose fija, escribe descripción y stats en la línea de estado y devuelve true o false; resetView restaura la vista sin valor de retorno |
| getMetrics() | fps por media exponencial, drawCalls de `renderer.info.render.calls`, activeEntities 8 y estado `title`, `playing`, `demo` o `focus` |

Rige `skills/_core/studio-contract.md`. Three.js y WebGL en Chromium sin gesto inicial, DPR
limitado a 2 también al redimensionar, `window.__STUDIO__` versión 1.0 antes del primer
fotograma y `document.body.dataset.studioReady = "1"` tras renderizar.

Desde la raíz del proyecto, tras cada integración:

```powershell
node "C:\Users\cesar\Documents\AI GAME DEV STUDIO\studio\bin\studio.mjs" audit .
```

La auditoría regenera `state/wiki.json` y las capturas; este documento se contrasta contra
ellas antes de publicar. Seguir [la hoja de ruta](../state/roadmap.json) y completar
`skills/_core/production-gate.md`. Mantener intactos el auditor, la rúbrica y los hashes
protegidos.
