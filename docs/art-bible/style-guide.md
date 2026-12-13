# Soria Voxel V2 · Guía visual de otoño

## Encuadres de referencia

Las seis imágenes locales guían composición, materiales y proporciones. Construir los volúmenes en 3D con el motor voxel-world. Comparar desde los ojos del jugador y desde arriba. Las referencias nunca sirven como capturas del motor.

| Referencia | Qué trasladar a la escena |
|---|---|
| [Puente y ermita](Gemini_Generated_Image_w0lhrbw0lhrbw0lh%20%284%29.jpeg) | Pretiles en diagonal hacia la roca, ermita escalonada, teja contra piedra. En TPS dejar paso visible delante del personaje |
| [Ribera](Gemini_Generated_Image_w0lhrbw0lhrbw0lh%20%283%29.jpeg) | Repetir arcos de medio punto y sus reflejos entre franjas verticales de álamos. Separar tablero y agua |
| [San Saturio](Gemini_Generated_Image_w0lhrbw0lhrbw0lh.jpeg) | Apoyar la fábrica clara en estratos irregulares. Dejar una ventana entre copas para leer el perfil desde el mirador |
| [Claustro](Gemini_Generated_Image_w0lhrbw0lhrbw0lh%20%281%29.jpeg) | Esquina apuntada con molduras en retroceso, columnas finas y arcos cruzados calados. Ver cielo y hierba entre apoyos |
| [Plaza realista](Gemini_Generated_Image_w0lhrbw0lhrbw0lh%20%282%29.jpeg) | Encadenar soportales en sombra, balcones de hierro y reloj por encima de los tejados. Abrir espacio alrededor de la fuente |
| [Plaza voxel](Gemini_Generated_Image_srg5mpsrg5mpsrg5.jpeg) | Usar el personaje como medida. Acercar mesas, bici y farol al borde del encuadre. Mantener el eje fuente–torre despejado |

La Alameda se diseña por continuidad con la ribera. Sustituir su frente de agua por un paseo de grava con dos filas de árboles, claros, bancos y paseantes que se cruzan. Reservar las siluetas estrechas y altas para los álamos del Duero.

## Paleta de trabajo sRGB

| Material | Sombra | Base | Luz |
|---|---|---|---|
| Sillar y adoquín | #786555 | #BEA384 | #E9D1A8 |
| Roca estratificada | #514B48 | #8D8275 | #BAAA94 |
| Teja | #773E30 | #AE5839 | #D68451 |
| Roble y vigas | #382C28 | #694533 | #A77649 |
| Hojas | #995023 | #DA9024 | #FFD362 |
| Duero | #24474D | #487879 | #9DB5A2 |
| Hierba y setos | #434E32 | #78804B | #ADB064 |

Agrupar cambios de tono por hilada, estrato o rama. Reservar el contraste fino para juntas, rejas, marcos y tallas. Evitar ruido por vóxel. Construir aleros salientes, ventanas retranqueadas y copas en racimos irregulares. Conservar huecos y voladizos en LOD lejano.

## Luz y vida

- **18 h, portada.** Sol direccional lateral a unos 15° de elevación, #FFD19A, relleno hemisférico #B7C7DA y horizonte #F6D6AD. Sombras largas con contacto bajo cornisas. Mantener separados cielo, lomas y tejados. Bruma solo al fondo.
- **12 h.** Luz más alta y neutra. Verificar relieve en sillares, sombra de soportales y reflejos rotos por pequeñas ondas. La superficie deja leer los pilares.
- **22 h.** Cielo #192B47, relleno azul #536B91, faroles #FFB766 y ventanas con intensidad desigual. Encender gradualmente al ocaso. A cinco metros se distingue la carcasa de cada lámpara.
- **Interiores.** En la taberna, paredes claras, vigas, barra, estantes abastecidos, mesas y bancos. En el zaguán, nicho, banco y farol. Combinar emisivo permanente y luz local. Desde fuera se distingue el fondo y desde dentro la salida.
- **Movimiento.** Ondas en la ribera, hojas que cruzan el patio, agua de la fuente, agujas según la hora y pasos en la Alameda. Congelar también estos detalles para inspección.

## Medidas y cámara

| Elemento | Medida |
|---|---|
| Módulo de terreno y arquitectura | 0,25 m. Usar modelos finos para herrajes y peldaños |
| Persona y ojos | 1,75 m y 1,62 m |
| Paso de puerta libre | 1,25 × 2,25 m, sin colisión en el hueco |
| Contrahuella y pasamanos | 0,18 m y 0,95 m |
| Asiento y mesa | 0,45 m y 0,75 m |
| Camino peatonal y calzada | 2 m y 5 m de ancho útil |
| TPS | Brazo inicial de 3,5 m, FOV vertical 62°, retraer ante obstáculos |

Probar el acceso en ambos sentidos y ambas cámaras. Pies, ruedas y muebles se apoyan en el suelo. Ningún arco se cierra al alejarse. Revisar puente, cuatro paradas e interiores a las tres horas indicadas, con HUD y sin él.

## Interfaz

HUD en español con tipografía de sistema, fondo tinta #202A32 al 92 %, texto marfil #FFF3D8 y foco dorado #FFD362. Cuerpo de 16 px, etiquetas de 14 px o más. Contraste de texto mínimo 4,5 a 1. Marcar visitas con número y marca de verificación además del color.

Situar progreso arriba a la izquierda y acción contextual abajo al centro. Dejar libres el horizonte y el centro de la marcha. Limitar el rótulo de llegada a dos segundos. En F9 usar una lista por grupos, foco de teclado visible y acción «Volver al paseo» siempre accesible.

A 390 × 844 px dejar márgenes seguros de 12 px, botones de al menos 44 × 44 px y desplazamiento vertical dentro de la lista. Separar el área de mirada de los botones. Ocultar indicaciones de teclado al tocar. Comprobar que el nombre «Alameda de Cervantes» cabe sin cortar ni desplazar el HUD.
