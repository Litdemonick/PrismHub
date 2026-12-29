/** Las capturas reales de la app que muestra la galería, una por zona. Las
 * imágenes viven en public/screenshots/windows/ y public/screenshots/tv/.
 *
 * Solo capturas de la app tal cual se ve, sin retocar. Android no va acá
 * hasta que su rediseño esté terminado. */
/** `ancho` y `alto` son los de la imagen real: la ventana de la galería toma
 * esa proporción, así la captura entra entera, sin recortes ni franjas. */
export type Captura = { clave: string; es: string; en: string; archivo: string; ancho: number; alto: number };

export const capturasDeWindows: Captura[] = [
  { clave: 'inicio', es: 'Inicio', en: 'Home', archivo: 'inicio.webp', ancho: 1920, alto: 1032 },
  { clave: 'biblioteca', es: 'Biblioteca', en: 'Library', archivo: 'biblioteca.webp', ancho: 1920, alto: 1032 },
  { clave: 'anime', es: 'Anime', en: 'Anime', archivo: 'anime.webp', ancho: 1920, alto: 1032 },
  { clave: 'peliculas', es: 'Películas', en: 'Movies', archivo: 'peliculas.webp', ancho: 1920, alto: 1032 },
  { clave: 'series', es: 'Series', en: 'Series', archivo: 'series.webp', ancho: 1920, alto: 1032 },
  { clave: 'mangas', es: 'Mangas', en: 'Manga', archivo: 'mangas.webp', ancho: 1920, alto: 1032 },
  { clave: 'comics', es: 'Cómics', en: 'Comics', archivo: 'comics.webp', ancho: 1920, alto: 1032 },
  { clave: 'extensiones', es: 'Extensiones', en: 'Extensions', archivo: 'extensiones.webp', ancho: 1920, alto: 1032 },
];

/** La app de televisor: la misma cantidad de zonas. */
export const capturasDeTv: Captura[] = [
  { clave: 'inicio', es: 'Inicio', en: 'Home', archivo: 'inicio.webp', ancho: 1264, alto: 711 },
  { clave: 'peliculas', es: 'Películas', en: 'Movies', archivo: 'peliculas.webp', ancho: 1264, alto: 711 },
  { clave: 'series', es: 'Series', en: 'Series', archivo: 'series.webp', ancho: 1264, alto: 711 },
  { clave: 'anime', es: 'Anime', en: 'Anime', archivo: 'anime.webp', ancho: 1264, alto: 711 },
  { clave: 'generos', es: 'Géneros', en: 'Genres', archivo: 'generos.webp', ancho: 1264, alto: 711 },
  { clave: 'envivo', es: 'En vivo', en: 'Live', archivo: 'envivo.webp', ancho: 1264, alto: 711 },
  { clave: 'biblioteca', es: 'Biblioteca', en: 'Library', archivo: 'biblioteca.webp', ancho: 1264, alto: 711 },
  { clave: 'extensiones', es: 'Extensiones', en: 'Extensions', archivo: 'extensiones.webp', ancho: 1264, alto: 711 },
];

export type Plataforma = 'windows' | 'tv';

export const capturasPor: Record<Plataforma, Captura[]> = {
  windows: capturasDeWindows,
  tv: capturasDeTv,
};
