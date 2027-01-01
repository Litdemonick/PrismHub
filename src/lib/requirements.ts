/**
 * Windows y televisores, por separado.
 *
 * Los umbrales de memoria y núcleos son los MISMOS que usa la app en
 * `PerfilDeAparato` para decidir el perfil del aparato (bajo/medio/alto):
 * por debajo del mínimo cae en el nivel "bajo" (calidad de vídeo tope 720p,
 * imágenes decodificadas al 75%, motores de extensión limitados a 6 vivos
 * a la vez); en o por encima del recomendado cae en "alto" (sin techo de
 * calidad, sin límite de motores). No es una cifra de marketing — es la
 * que ya corre en el código.
 */
const windows = {
  es: {
    min: { os: 'Windows 10 (64 bits)', ram: '2 GB', cpu: '2 núcleos', storage: '~250 MB libres' },
    rec: { os: 'Windows 11', ram: '4 GB o más', cpu: '4 núcleos o más', storage: '~500 MB libres' },
  },
  en: {
    min: { os: 'Windows 10 (64-bit)', ram: '2 GB', cpu: '2 cores', storage: '~250 MB free' },
    rec: { os: 'Windows 11', ram: '4 GB or more', cpu: '4 cores or more', storage: '~500 MB free' },
  },
} as const;

/** El televisor es otra app, más liviana: Android 7 es lo más viejo donde se
 * puede instalar (minSdk 24) y 1 GB es la memoria para la que se diseñó. */
const tv = {
  es: {
    min: { os: 'Android TV / Fire OS con Android 7', ram: '1 GB', cpu: '4 núcleos (32 o 64 bits)', storage: '~700 MB libres' },
    rec: { os: 'Android 9 o más nuevo', ram: '2 GB o más', cpu: '4 núcleos de 64 bits', storage: '1 GB libre, para descargas' },
  },
  en: {
    min: { os: 'Android TV / Fire OS based on Android 7', ram: '1 GB', cpu: '4 cores (32 or 64-bit)', storage: '~700 MB free' },
    rec: { os: 'Android 9 or newer', ram: '2 GB or more', cpu: '4 cores, 64-bit', storage: '1 GB free, for downloads' },
  },
} as const;

export const requirements = { windows, tv } as const;
