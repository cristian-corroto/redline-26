<div align="center">

<img src=".github/readme/banner.webp" alt="REDLINE/26: web del Mundial de MotoGP 2026" width="100%">

<br>

**El Mundial de MotoGP 2026 contado como una retransmisión, con datos oficiales que se actualizan solos tras cada sesión.**

<br>

[![Ver la web](https://img.shields.io/badge/ver%20la%20web-redline.cristiancorroto.com-07070A?style=for-the-badge&labelColor=FF2D1F)](https://redline.cristiancorroto.com/)
![Datos](https://img.shields.io/badge/datos-en%20tiempo%20real-07070A?style=for-the-badge&labelColor=FF8A00)

![HTML · CSS · JS](https://img.shields.io/badge/HTML·CSS·JS-sin%20compilar-07070A?style=for-the-badge&logo=javascript&logoColor=FFC21A)
![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-07070A?style=for-the-badge&logo=github&logoColor=F4F1EC)
![Cloudflare Pages](https://img.shields.io/badge/réplica-Cloudflare%20Pages%20·%20KV-07070A?style=for-the-badge&logo=cloudflare&logoColor=F38020)
![GitHub Actions](https://img.shields.io/badge/GitHub-Actions-07070A?style=for-the-badge&logo=githubactions&logoColor=2088FF)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-07070A?style=for-the-badge&logo=greensock&logoColor=88CE02)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-07070A?style=for-the-badge&logo=threedotjs&logoColor=F4F1EC)

</div>

---

## En 30 segundos

<div align="center">
<a href="https://redline.cristiancorroto.com/"><img src=".github/readme/vista-previa.webp" alt="Vista previa animada de la portada" width="100%"></a>
<br><sub>▶ La portada: el trazado se dibuja solo y cada categoría tiene su escena al hacer scroll.</sub>
</div>

<br>

REDLINE/26 sigue el **Mundial de MotoGP, Moto2 y Moto3** en cinco páginas: inicio, calendario, resultados, clasificación y circuitos.

- 📡 **Se mantiene sola**: un proceso automático lee la API pública de resultados cada 30 minutos en fin de semana de carrera y la web se actualiza sola, sin tocar el código ni volver a publicar.
- 🧮 **Calcula, no copia**: ganadores, poles, constructores, puntos en juego y quién ya es campeón salen de los datos en bruto.
- ✍️ **Textos que se escriben solos**: los titulares de la portada cambian según quién lidera y por cuánto.
- 🛟 **Nunca en blanco**: si la API falla, usa la última copia guardada.
- 🎬 **Estética de televisión**: tipografía grande, escenas fijas al hacer scroll, cortinillas entre páginas y partículas en 3D.

---

## La web

<img src=".github/readme/capturas/circuitos.webp" alt="Mapa de la temporada" width="100%">
<p align="center"><sub><b>Circuitos</b> · la ruta del Mundial en un mapa SVG hecho a mano, con ampliación de Europa y los kilómetros recorridos.</sub></p>

<table>
<tr>
<td width="50%"><img src=".github/readme/capturas/clasificacion.webp" alt="Duelo por el título"><br><sub><b>Clasificación</b> · el duelo por el título, con la ventaja y los puntos que quedan en juego.</sub></td>
<td width="50%"><img src=".github/readme/capturas/resultados.webp" alt="Reparto de victorias y poles"><br><sub><b>Resultados</b> · victorias y poles por piloto y por fábrica, calculadas carrera a carrera.</sub></td>
</tr>
<tr>
<td><img src=".github/readme/capturas/proxima-carrera.webp" alt="Cuenta atrás de la próxima carrera"><br><sub><b>Próxima carrera</b> · cuenta atrás con la hora local del circuito y la de España.</sub></td>
<td><img src=".github/readme/capturas/calendario.webp" alt="Calendario de la temporada"><br><sub><b>Calendario</b> · las 22 rondas por meses, con el ganador de cada Gran Premio.</sub></td>
</tr>
</table>

<table>
<tr>
<td width="33%" align="center"><img src=".github/readme/capturas/movil-inicio.webp" alt="Inicio en móvil" width="240"></td>
<td width="33%" align="center"><img src=".github/readme/capturas/movil-clasificacion.webp" alt="Clasificación en móvil" width="240"></td>
<td width="33%" align="center"><img src=".github/readme/capturas/movil-calendario.webp" alt="Calendario en móvil" width="240"></td>
</tr>
</table>
<p align="center"><sub><b>En el móvil</b> · las cinco páginas adaptadas, con menú propio.</sub></p>

---

## Cómo funciona por dentro

<img src=".github/readme/arquitectura.webp" alt="Arquitectura: una tarea programada en GitHub Actions lee la API pública de resultados, motogp.mjs calcula la temporada y la publica como archivo en GitHub Pages, con una réplica en Cloudflare; la web la pide a /api/season y live.js genera datos y titulares para las 5 páginas; si la API cae, usa una copia de respaldo." width="100%">

### Decisiones técnicas

| Principio | Cómo se cumple |
|---|---|
| **Cero mantenimiento** | Los resultados no viven en el código: un proceso programado en GitHub Actions los pide a la API, los calcula y los publica junto a la web en `/api/season`. Nadie tiene que tocar el código tras cada carrera. |
| **Respetuosa con la fuente** | La API se consulta en un horario fijo (cada 30 minutos en fin de semana de carrera, cada 6 horas el resto), haya las visitas que haya. Los visitantes leen la copia publicada, que responde al instante. |
| **Tres niveles de respaldo** | API en vivo → última copia guardada en el navegador → copia incluida en la web. |
| **Dos proveedores** | Se publica a la vez en GitHub Pages (principal) y en Cloudflare Pages con Functions y KV (réplica). Si uno falla o lo bloquean, basta con cambiar el DNS. |
| **Casos raros contemplados** | Banderas rojas con nueva salida, carreras canceladas y el final de temporada. |
| **Sin compilar** | HTML, CSS y JavaScript con módulos ES. Las librerías van en local, sin depender de CDN. |
| **Rápida y segura** | HTTPS obligatorio, sin dependencias externas en tiempo de ejecución y librerías servidas desde el propio dominio. |
| **Accesible** | Contraste AA en los textos secundarios y animaciones reducidas para quien tenga activado «reducir movimiento» en su sistema. |
| **Sin material oficial** | Ni logos ni fotos: el trazado de la portada es una ilustración. |

## En cifras

| Concepto | Valor |
|---|---|
| Páginas | **5**, en ordenador y en móvil |
| Categorías | **3**: MotoGP, Moto2 y Moto3 |
| Grandes Premios | **22**, actualizados solos durante la temporada |
| Código | **unas 4.000 líneas** de JavaScript, CSS y HTML, sin contar datos ni librerías |
| Actualización | como mucho 30 minutos después de cada sesión, sin publicar de nuevo |

## Tecnologías

**HTML** · **CSS** · **JavaScript** (módulos ES) · **GitHub Actions** · **GitHub Pages** · Cloudflare Pages Functions + KV (réplica) · API REST · GSAP + ScrollTrigger · Lenis · Three.js (WebGL) · SVG

## Estructura

```
index.html · calendario.html · resultados.html · clasificacion.html · circuitos.html
css/main.css               variables, tipografía, componentes y páginas
js/live.js                 carga /api/season (o la copia) y genera los titulares
js/home.js, calendario.js, resultados.js, clasificacion.js, circuitos.js
js/effects.js · fx3d.js    scroll suave, textos animados y partículas WebGL
js/transition.js           cortinilla entre páginas
functions/api/season.js    función /api/season de la réplica (lee los datos de Cloudflare KV)
lib/motogp.mjs             lectura de la API y cálculos
scripts/write-season.mjs   genera /api/season para GitHub Pages (GitHub Actions, programado)
scripts/publish-season.mjs publica los datos en KV para la réplica (GitHub Actions, programado)
scripts/build.mjs          prepara dist/ para publicar
scripts/snapshot.mjs       regenera la copia de respaldo
```

**Verla en local:** los módulos ES necesitan un servidor, no basta con abrir el archivo.

```bash
python -m http.server 8080    # y abre http://localhost:8080
```

En local, sin `/api/season`, la web usa la copia de respaldo.

## Autor

Diseñada y desarrollada por **Cristian Corroto**, con apoyo intensivo de IA en el código, las animaciones y la integración con la API. La idea fue mía: que la web se sintiera como una retransmisión de televisión. Elegí el estilo y las animaciones, revisé cada pantalla hasta que la portada estuvo a la altura y, cuando actualizar los datos a mano tras cada Gran Premio se volvió un problema, propuse que la web se actualizara sola y comprobé que los datos coincidieran con los oficiales.

[Ver la web](https://redline.cristiancorroto.com/) · [Portfolio](https://cristiancorroto.com) · [LinkedIn](https://www.linkedin.com/in/cristian-corroto)

---

<sub>© 2026 Cristian Corroto. Todos los derechos reservados. MotoGP™, Moto2™ y Moto3™ son marcas de Dorna Sports. REDLINE/26 es un proyecto personal sin relación con Dorna ni con MotoGP; los datos proceden de la API pública de resultados que usa motogp.com.</sub>
