# Soria Voxel V2 · Diseño vivo v1.4

Fase 5 · distribución estática · `soria-voxel-v2` · `web-single-html` · `game/index.html`

## Estado verificado · round_07

La [auditoría de distribución](../state/captures/feat-soria-codex-v1/round_07/audit_report.json) captura la portada, cinco destinos y 21 fichas. El [catálogo generado por el motor](../state/wiki.json) conserva las miniaturas, posiciones y estadísticas de cada entidad. Las posiciones de peatones y vehículos cambian durante el paseo.

La Alameda tiene caminos de grava enlazados, ocho parterres y un quiosco accesible. En la Plaza Mayor, dos leones vierten agua en las pilas bajo los balcones con las banderas de Soria y Castilla y León. Las laderas de San Saturio combinan roca y matorral. El viajero viste el [traje festivo de piñorro](https://sorianoticias.com/noticia/2025-06-29-asi-es-el-traje-de-pinorra-la-vestimenta-tradicional-que-engalana-el-domingo-de-caleras-122366).

| Grupo | Total | Contenido |
|---|---:|---|
| items | 2 | Bicicleta y coche clásico |
| characters | 7 | Viajero, Lola, Martín e Inés en la Alameda y Pilar, Leo y Vera en la Plaza |
| locations | 9 | Puente medieval, Ribera del Duero, San Juan de Duero, Plaza Mayor, Alameda de Cervantes, calle Mayor, Santa María la Mayor, torre de Doña Urraca y vista de Valonsadero con el Pico Frentes |
| quests | 1 | Paseo por Soria |
| mechanics | 2 | Cámara a pie y Luz del Duero |

**Desvíos de la ronda 7.** Desde la fuente, toma la salida lateral opuesta a la Alameda. La calle Mayor tiene dos galerías de seis arcos y conduce a una plazuela. Santa María la Mayor y la torre de Doña Urraca se inspiran en el [conjunto de la Plaza Mayor](https://www.turismosoria.es/que-ver/monumentos/plaza-mayor/). La posición de los edificios está adaptada al mapa. Desde el puente se ven las copas del [monte Valonsadero y el Pico Frentes](https://www.sorianitelaimaginas.com/espacios-naturales/monte-valonsadero/). Estas cuatro vistas de F9 no cambian el objetivo de cuatro visitas.

**Música.** El botón ♫ o la tecla M activa y pausa un pasodoble instrumental original en bucle inspirado en los [ritmos sanjuaneros](https://www.ccyl.es/Publicaciones/TextoEntradaBOCCL?Fichero=%5C%5CSIRDOCfiles%5Csirdoc%24%5CXML%5CEBOCCL%5C11L%5CBOCCL1100281%5CBOCCL-11-008759.xml). El juego empieza en silencio. La bicicleta gira dos tercios del ángulo anterior a igual desplazamiento y entrada lateral.

## Visión y pilares

Desde el puente medieval, el jugador ve la ermita entre la roca y los álamos dorados. Puede
seguir la ribera, cruzar hacia los soportales o rodear la plaza. Una vuelta corta permite
reconocer Soria y deja libertad para quedarse hasta que se enciendan las farolas.

| Pilar | Estado | Lo que ya se puede comprobar |
|---|---|---|
| 1. Orientarse por la arquitectura | **Implementado** | El HUD nombra la parada pendiente más cercana, marca su rumbo con una flecha y da la distancia en metros. Desde el puente se distinguen torre, arcos y copas |
| 2. Recorrer un espacio continuo | **Implementado** | Las cinco zonas viven en una sola escena, sin cargas ni fundidos. Escala de 1 m, vóxel de 0,25 m |
| 3. Ver pasar la tarde | **Parcial** | Ciclo real de 12 min por día con faroles y ventanas al anochecer, ondas y hojas en movimiento. Seis paseantes recorren dos circuitos y la fuente tiene surtidores animados |
| 4. Acceso inmediato | **Parcial** | Portada con vista aérea, inicio a pie y F9 sin requisitos. La bicicleta espera en el puente y el coche en la plaza |

## Vuelta de descubrimiento (implementada)

Arranque en portada aérea; «Iniciar paseo» o Intro colocan al jugador en tercera persona
sobre el puente, mirando por la calzada libre. El HUD propone «Visita los cuatro lugares ·
0/4», señala la parada pendiente más cercana y muestra el reloj de juego. El puente es el
origen y no suma visita: el contador cuenta solo `ribera`, `patio`, `plaza` y `alameda`.

| Tramo | Distancia en línea recta | Dónde cuenta la visita |
|---|---:|---|
| Puente → ribera del Duero | 32 m | Mirador frente a San Saturio |
| Ribera → San Juan de Duero | 51 m | Patio abierto entre los arcos |
| San Juan → Plaza Mayor, de vuelta por el puente | 91 m | Borde de la fuente |
| Plaza → Alameda de Cervantes | 57 m | Paseo arbolado con bancos |

Total 231 m de recorrido mínimo; la hoja de ruta admite 240 m ±15 %. Las distancias se
calculan con las coordenadas reales del catálogo, no con medidas de pasillo.

**Registro de visitas.** Una parada cuenta cuando el jugador está a menos de 4 m de su
centro, apoyado en el suelo y a pie. Cualquier orden vale y cada parada se registra una sola
vez. Llegar por F9 no acredita la visita: hay que alejarse 4 m y volver andando.

**Recuerdos opcionales.** A menos de 5 m, a pie, pulsa F o toca la acción para avistar San Saturio, seguir el trazado de los arcos, lanzar una moneda o levantar las hojas. Duran 3,4 s y se pueden cerrar con la misma entrada.

**Cierre.** A 4/4 se desbloquea Guardar postal (P), que descarga la vista actual con un marco y el título del paseo. El HUD pasa a «Paseo completo · 4/4», aparece el botón «Repetir» y la
indicación muestra «Sigue explorando». Repetir devuelve al puente y limpia las visitas. Sin
cronómetro ni penalización.

**Prueba de teclado de la ronda 7.** Ejecutar `node tools/touch-round-03.cjs --desktop`. El recorrido automatizado con WASD y Mayús alcanzó [4/4](../state/captures/feat-soria-codex-v1/round_07/desktop/finish.png) en 48,53 s. Probó F en cada parada, la [postal](../state/captures/feat-soria-codex-v1/round_07/desktop/postal.png) y el reinicio. Las [siete muestras](../state/captures/feat-soria-codex-v1/round_07/desktop/metrics.json) de render incluyen el reflejo cuando está activo.

**Prueba táctil a 390 × 844 (ronda 7).** En Chrome con entrada táctil emulada, la ruta a pie llegó a [4/4](../state/captures/feat-soria-codex-v1/round_07/touch/finish.png) en 47,08 s sin teclado ni F9. [Repetir](../state/captures/feat-soria-codex-v1/round_07/touch/replay.png) devolvió al viajero y a los vehículos a sus posiciones iniciales. La prueba usa coordenadas para orientar la palanca. Queda pendiente medir el tiempo de una persona sin ayuda.

Ejecutar `node tools/touch-round-03.cjs` desde la raíz para comprobar el recorrido, los botones de 44 px o más, el ancho de la pantalla y la vuelta desde F9 en [bicicleta](../state/captures/feat-soria-codex-v1/round_07/touch/bike-demo.png) y [coche](../state/captures/feat-soria-codex-v1/round_07/touch/car-demo.png).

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
| Dinteles | Las portadas del claustro y los soportales permiten pasar a pie; no hay puertas de interior |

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

**Ronda 5.** Laderas escalonadas, orillas sinuosas y quiosco al fondo de la Alameda. La ermita tiene tambor octogonal y linterna, el claustro alterna arcos entrelazados y portadas apuntadas y la Plaza tiene balcones de hierro y reloj animado. La ruta sigue una geografía comprimida.

## Contrato de ejecución

La instrucción del proyecto fija `game/index.html` como único destino de edición del juego dentro del
proyecto. Usar Windows y Node. El núcleo de `scaffold/01-core.js`, `02-voxel.js` y
`03-render.js` está integrado con mallado greedy, oclusión ambiental, colisiones y LOD.
`three.module.min.js` se sirve local: sin CDN ni rutas de desarrollo.

| API estable | Comportamiento real en `round_07` |
|---|---|
| listSpots(), goToSpot(name) | Cinco nombres estables; mover devuelve true, nombre desconocido false |
| setTimeOfDay(hour), setFrozen(bool), unlockDemoMode() | Booleanos; horas 0–23; congelar detiene movimiento, tiempo y simulación manteniendo el render; F9 queda habilitado |
| exportCatalog() | Cinco arrays con id, name, description y stats reales; dos vehículos en `items`; `location` identifica el circuito de los paseantes |
| focusEntity(group,id), resetView() | Encuadra la entidad con una pose fija, escribe descripción y stats en la línea de estado y devuelve true o false; resetView restaura la vista sin valor de retorno |
| getMetrics() | fps por media exponencial, drawCalls de `renderer.info.render.calls`, activeEntities 18 y estado `title`, `playing`, `demo` o `focus` |

Rige `skills/_core/studio-contract.md`. Three.js y WebGL en Chromium sin gesto inicial, DPR
limitado a 2 también al redimensionar, `window.__STUDIO__` versión 1.0 antes del primer
fotograma y `document.body.dataset.studioReady = "1"` tras renderizar.

Desde la raíz del proyecto, regenerar el paquete antes de cada auditoría. El auditor da prioridad a `game/dist/` y sirve su `index.html` junto a la copia local de Three.js.

```powershell
node tools/build.mjs
node "C:\Users\cesar\Documents\AI GAME DEV STUDIO\studio\bin\studio.mjs" audit .
```

**Comprobación reutilizable.** Ejecutar `node tools/check-release.cjs` después de la auditoría. Compara los hashes protegidos y la distribución con el código fuente, comprueba las miniaturas, abre cada ficha de F9 y prueba la música y el paso por la calle Mayor. Revisar además las imágenes completas. Una captura puede tener contenido y quedar parcialmente tapada por una farola.

La auditoría regenera `state/wiki.json` y las capturas; este documento se contrasta contra
ellas antes de publicar. Seguir [la hoja de ruta](../state/roadmap.json) y completar
`skills/_core/production-gate.md`. Mantener intactos el auditor, la rúbrica y los hashes
protegidos.
