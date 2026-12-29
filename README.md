<div align="center">

<img width="180" src=".github/assets/logo.png" alt="PrismHub" />

# PrismHub

**Anime, películas y series, mangas, cómics y canales en vivo — en una sola app nativa. Gratis, sin cuentas y sin anuncios.**

[![Releases](https://img.shields.io/github/v/release/Litdemonick/PrismHub?style=for-the-badge&label=versi%C3%B3n)](https://github.com/Litdemonick/PrismHub/releases)
[![Descargas](https://img.shields.io/github/downloads/Litdemonick/PrismHub/total?style=for-the-badge)](https://github.com/Litdemonick/PrismHub/releases)
[![Licencia](https://img.shields.io/badge/licencia-freeware-informational?style=for-the-badge)](https://litdemonick.github.io/PrismHub/#/license)
[![Plataforma](https://img.shields.io/badge/plataforma-Windows%20%7C%20Android%20TV-informational?style=for-the-badge)](#instalación)

**[🌐 Sitio oficial](https://litdemonick.github.io/PrismHub/) · [⬇️ Descargar](https://litdemonick.github.io/PrismHub/) · [💬 Discord](https://discord.gg/a9vBhQwqHa)**

</div>

---

## Tabla de contenidos

- [Qué es PrismHub](#qué-es-prismhub)
- [Capturas](#capturas)
- [Por qué existe](#por-qué-existe)
- [Instalación](#instalación)
- [Extensiones y de dónde sale el contenido](#extensiones-y-de-dónde-sale-el-contenido)
- [¿Es seguro?](#es-seguro)
- [Reportar un fallo](#reportar-un-fallo)
- [Licencia](#licencia)

---

## Qué es PrismHub

Una aplicación **nativa** — no una página web empaquetada — para ver anime,
películas y series, seguir canales en vivo y, en Windows, leer mangas y
cómics, todo desde un mismo lugar. **La versión 2 ya está en
Windows 10 y 11 (64 bits) y en televisores** con Android TV, Google TV, Fire TV o
TV Box; cada plataforma avanza con su propia versión.

- **Cinco zonas:** Anime, Películas y series, Mangas, Cómics y En vivo. En el
  televisor no hay mangas ni cómics: es todo para mirar.
- **El catálogo crece sin esperar una versión nueva de la app.** Los
  sitios nuevos y los arreglos llegan actualizando el repositorio de
  extensiones, no reinstalando PrismHub.
- **Varios servidores por episodio.** Si uno falla, cambiar al siguiente
  es un toque — la app ya trae la lista completa, no hay que salir a
  buscarla.
- **Descargas para ver sin conexión.** Episodios y capítulos sueltos o
  temporadas enteras, eligiendo servidor y calidad, para mirar o leer sin
  internet desde la misma app.
- **Lector integrado** para mangas y cómics (en Windows).
- **En el televisor, con lo que tengas a mano:** el control, un mando de
  PlayStation, Xbox o genérico, o un teclado y un ratón.
- **Perfiles.** Varios en el mismo aparato, cada uno con su historial y sus
  favoritos, con PIN si querés.
- **Tu progreso, en tu aparato.** Sin cuentas ni servidores propios
  registrando qué mirás.
- **Se actualiza desde adentro.** La app avisa cuando hay una versión
  nueva y se instala sin salir a buscarla.
- **Sin anuncios.** En ningún lado.

## Capturas

Capturas reales de la app, sin retoques. En la PC:

<div align="center">
<img src="public/screenshots/windows/inicio.webp" alt="Inicio de PrismHub en Windows" width="820" />
<br /><br />
<img src="public/screenshots/windows/anime.webp" alt="Zona Anime" width="405" />
<img src="public/screenshots/windows/peliculas.webp" alt="Zona Películas" width="405" />
<br />
<img src="public/screenshots/windows/mangas.webp" alt="Zona Mangas" width="405" />
<img src="public/screenshots/windows/extensiones.webp" alt="Extensiones" width="405" />
</div>

Y en el televisor, con una app propia:

<div align="center">
<img src="public/screenshots/tv/inicio.webp" alt="Inicio de PrismHub en un televisor" width="820" />
<br /><br />
<img src="public/screenshots/tv/peliculas.webp" alt="Películas en el televisor" width="405" />
<img src="public/screenshots/tv/biblioteca.webp" alt="Biblioteca en el televisor" width="405" />
</div>

## Por qué existe

No depender de un solo sitio. Cada extensión sabe hablar con una fuente
distinta y le devuelve a la app un mismo formato — así que cuando un sitio
cae, cambia de dominio o deja de andar, arreglar la extensión alcanza:
no hace falta esperar una actualización de la app entera, ni perder el
historial o los favoritos que ya tenías.

## Instalación

| Plataforma | Estado |
|---|---|
| **Windows 10 / 11 (64 bits)** | Disponible. Instalador en [el sitio](https://litdemonick.github.io/PrismHub/#/windows), o desde PowerShell: `irm https://raw.githubusercontent.com/Litdemonick/PrismHub/main/install/install.ps1 \| iex` |
| **Android** (celular y tablet) | Próximamente — se está rediseñando |
| **Linux** | Sin verificar — todavía no se probó que funcione, así que por ahora no se puede instalar |
| **Android TV, Google TV, Fire TV, TV Box** (Android 7 o más) | Beta. [APK de televisor](https://github.com/Litdemonick/PrismHub/releases/latest/download/PrismHub-TV.apk), o en la app Downloader, con el código **`7107978`** |

## Extensiones y de dónde sale el contenido

**El contenido no es de PrismHub.** Es de cada sitio de internet y de
quienes lo crearon: la app no lo aloja, no lo distribuye y no le cambia
el nombre. Cada fuente aparece siempre con su nombre y su dirección
reales.

Las extensiones que se conectan a esos sitios salen de un solo lugar:
**[prism+](https://github.com/Litdemonick/prism-plus)**, el repositorio
oficial, ya configurado de fábrica — no hay que agregar ni buscar nada por
tu cuenta. Es público, bajo licencia MIT, y ahí se puede leer exactamente
qué hace cada extensión antes de instalarla, o proponer un sitio nuevo.

## ¿Es seguro?

- No instala nada oculto ni junta datos de quien la usa: no hay cuentas
  ni un servidor propio guardando qué mirás.
- No aloja ni distribuye contenido propio: cada extensión lee un sitio
  público de terceros, igual que lo haría un navegador.
- Cada extensión que se publica en prism+ se firma con Ed25519 antes de
  llegar a la app, y la app rechaza las que no estén firmadas o se hayan
  alterado — el detalle está en el
  [README de ese repositorio](https://github.com/Litdemonick/prism-plus#seguridad).
- El instalador no tiene firma digital todavía (ese certificado cuesta
  dinero, y este proyecto no cobra nada) — por eso Windows a veces
  desconfía de él la primera vez. Es un aviso por falta de firma, no un
  análisis real del archivo.

## Reportar un fallo

- [Abrir un Issue](https://github.com/Litdemonick/PrismHub/issues)
- Discord — [canal #soporte-prismhub](https://discord.gg/a9vBhQwqHa)
- Correo: badleon2744@gmail.com

## Licencia

**Freeware.** Gratis para descargar y usar. El código fuente de la
aplicación no es público, y esta licencia no otorga derechos sobre él —
texto completo en [litdemonick.github.io/PrismHub](https://litdemonick.github.io/PrismHub/#/license).

Las extensiones de [prism+](https://github.com/Litdemonick/prism-plus) son
un proyecto aparte, bajo licencia MIT: se pueden leer, modificar y
redistribuir libremente.

---

<div align="center">

Hecho por [Litdemonick](https://github.com/Litdemonick) · [LinkedIn](https://www.linkedin.com/in/carlos-miranda-89239339b/)

</div>
