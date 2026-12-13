# Soria Voxel V2 · Diseño vivo v1.0

Fase 0 cerrada · `soria-voxel-v2` · `web-single-html` · `imported.voxel-world`

Las secciones de diseño describen la próxima versión jugable. El inventario distingue la base auditada del alcance previsto. Revisar este documento frente al motor en las fases 3 y 5.

## Visión y pilares

Desde el puente medieval, el jugador ve la ermita entre la roca y los álamos dorados. Puede seguir la ribera, cruzar hacia los soportales o montar en bicicleta. Una vuelta corta permite reconocer Soria y deja libertad para quedarse hasta que se enciendan las farolas.

1. **Orientarse por la arquitectura.** Al avanzar diez segundos desde el puente se ve el primer desvío señalizado. La torre guía hacia la plaza y las copas enmarcan la entrada a la Alameda.
2. **Recorrer un espacio continuo.** Comprimir distancias entre lugares y conservar la escala humana de puertas, mobiliario y vehículos. Se cruza el umbral sin fundido ni cambio de escena.
3. **Ver pasar la tarde.** Reflejos, hojas, paseantes y luces cambian durante el paseo. Cada zona tiene movimiento visible a pie.
4. **Acceso inmediato.** Se puede terminar a pie. La bici, el coche clásico y F9 están disponibles sin requisitos.

## Vuelta de descubrimiento

Inicio en tercera persona sobre el puente, mirando por la calzada libre hacia la orilla de la ermita. El HUD propone «Visita los cuatro lugares · 0/4» y señala la parada pendiente más cercana. El puente es el origen, no suma una visita.

| Tramo sugerido | Distancia de diseño por camino | Dónde cuenta la visita |
|---|---:|---|
| Puente → ribera del Duero | 35 m | Mirador frente a San Saturio, sobre el agua y encajada en la roca |
| Ribera → San Juan de Duero | 55 m | Patio abierto tras pasar bajo los arcos entrelazados |
| San Juan → Plaza Mayor, de vuelta por el puente | 95 m | Borde de la fuente, entre la torre del reloj y los soportales |
| Plaza → Alameda de Cervantes (La Dehesa) | 55 m | Primer cruce del paseo arbolado con bancos y paseantes |

Cada zona tiene un área transitable de llegada de unos 4 m de radio, limitada al suelo correcto. Al entrar andando o en vehículo permitido, registrar una sola vez, mostrar el nombre y actualizar la indicación. Cualquier orden vale. Al completar las cuatro, mostrar «Paseo completo · 4/4» y ofrecer repetir o seguir explorando. Repetir devuelve al puente y limpia las visitas. Sin cronómetro ni penalización. Objetivo de prueba con teclado y sin F9, menos de tres minutos incluyendo orientación (240 m a 3 m/s dejan unos 100 s de margen).

La bicicleta espera en la cabecera del puente del lado de la ciudad y el coche en la calle de acceso a la plaza. Una calzada continua conecta esa cabecera, la plaza y el borde de la Alameda. El coche se limita a la calzada y la bicicleta admite también caminos anchos. Aparcar antes de escaleras, claustro e interiores. Al bajar, elegir suelo libre adyacente o pedir que se avance si no lo hay. Mantener el vehículo donde se dejó. La taberna castellana bajo los soportales y el zaguán de la ermita son desvíos opcionales a pie. No se requieren tráfico simulado, diálogos, economía ni audio.

## Controles y escala

| Entrada | Respuesta prevista |
|---|---|
| WASD o flechas | Caminar respecto a cámara. En vehículo, acelerar, frenar y retroceder, girar |
| Clic en escena y ratón | Pointer Lock sin arrastre. Derecha gira a derecha, subir mira arriba |
| Mayús / Espacio | Correr / saltar a pie, con respuesta breve al aterrizar |
| E | Montar cerca del vehículo indicado o bajar en parado |
| V | Alternar TPS y FPS conservando la dirección de mirada |
| Esc | Cerrar la vista activa y liberar el puntero |
| F9 | Abrir o cerrar la visita de demostración |

Sensibilidad de 0,0005 a 0,006 rad/px, inicial 0,0022, con deslizador persistente en `localStorage`. Movimiento disponible sin capturar el puntero. En táctil, palanca izquierda, arrastre derecho y botones de correr, saltar, acción, vista y demo.

Un metro por unidad, vóxel de 0,25 m, altura 1,75 m, ojos a 1,62 m. Puertas de 2,25 m libres como mínimo de diseño, escalones de 0,18 m y pasamanos de 0,95 m con geometría fina. Acortar la cámara TPS ante paredes y dinteles. Proteger los bordes del río y devolver al último suelo seguro si se sale del terreno.

## Inventario verificado y alcance

Auditoría de partida `round_00` de la plantilla, antes de construir Soria. Solo `window.__STUDIO__.exportCatalog()` determina el inventario real. La última columna orienta la producción y no proporciona registros para la wiki.

| Grupo | Base auditada | Trabajo previsto |
|---|---|---|
| items | 3 | Clasificar solo objetos interactivos que existan en el motor |
| characters | 2 | Paseantes con recorridos en La Dehesa |
| locations | 3 | Cuatro zonas conectadas, puente y dos interiores visitables |
| quests | 1 | Sustituir el objetivo de plantilla por la vuelta de cuatro visitas |
| mechanics | 3 | Verificar cámara, movilidad, ciclo de luz y demostración en la nueva escena |

Retirar del catálogo los contenidos de plantilla al retirar sus implementaciones. Admitir grupos vacíos. Regenerar [la wiki](../state/wiki.json) por auditoría y contrastar cada ficha con su captura y estadísticas reales.

## Dirección de arte

[Guía visual](art-bible/style-guide.md) basada en las seis referencias locales. Piedra miel, teja, hierro y madera oscura contra agua verde azulada. Arranque a las 18 h de juego con sol bajo. Ciclo continuo de 12 minutos por día, farolas y ventanas al anochecer. Conservar la silueta de los arcos, el reflejo del puente y los huecos iluminados de la taberna tanto a nivel de calle como en vista general.

## Contrato de ejecución

La nota abierta fija `game/index.html` como único destino de edición del juego dentro del proyecto. Usar Windows y Node. Integrar desde `C:\Users\cesar\Documents\AI GAME DEV STUDIO\skills\imported\skills\voxel-world` el núcleo real de `scaffold/01-core.js`, `02-voxel.js`, `03-render.js` y el arranque de `99-boot.js`. Conservar mallado greedy, oclusión ambiental, colisiones y LOD. Rediseñar `05-plan.js` para el Duero y adaptar los sistemas de jugador, vehículos, población y atmósfera de `reference-build/acorn-falls/` dentro del HTML. Arte propio de Soria. Empaquetar dependencias locales, sin rutas de desarrollo ni CDN en producción.

Rige `skills/_core/studio-contract.md`. Three.js y WebGL en Chromium sin gesto inicial, DPR limitado a 2 también al redimensionar. Exponer `window.__STUDIO__` versión `1.0` antes del primer fotograma, responder en menos de 10 s y marcar `document.body.dataset.studioReady = "1"` tras renderizarlo.

| API estable | Comportamiento verificable |
|---|---|
| listSpots(), goToSpot(name) | Nombres estables y legibles. Devolver true solo al mover, false ante nombres desconocidos |
| setTimeOfDay(hour), setFrozen(bool), unlockDemoMode() | Devolver booleanos. Aplicar horas 0–23, pausar simulación manteniendo render y habilitar F9 |
| exportCatalog() | Cinco arrays del inventario, id estable y único por grupo, name, description y datos reales de stats y location cuando procedan |
| focusEntity(group,id), resetView() | Aislar el sujeto al 45–70 % del encuadre, devolver booleano y false para id desconocido. Restaurar cámara y visibilidad sin valor de retorno |
| getMetrics() | fps por media exponencial de tiempos reales, drawCalls de renderer.info.render.calls, activeEntities y state del juego |

F9 lista todos los destinos y entradas reales de los cinco grupos. Un clic teletransporta directamente o encuadra el sujeto y muestra su estado. Guardar posición, montura, cámara y progreso al abrir. Suspender el registro de visitas durante la inspección y restaurar la partida al cerrar.

Desde la raíz del proyecto, ejecutar tras cada integración

```powershell
node "C:\Users\cesar\Documents\AI GAME DEV STUDIO\studio\bin\studio.mjs" audit .
```

Seguir [la hoja de ruta](../state/roadmap.json) y completar `skills/_core/production-gate.md` antes de publicar. Mantener intactos el auditor, la rúbrica y los hashes protegidos.
