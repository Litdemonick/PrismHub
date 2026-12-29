import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'es' | 'en';

const STORAGE_KEY = 'prismhub-lang';

// Colocar el diccionario, el contexto, el proveedor y el hook en un mismo
// archivo es el patrón habitual para esto — separarlos en más archivos no
// gana nada salvo que el refresco en caliente de Vite sea "rápido" en vez de
// una recarga completa durante el desarrollo, que es justo lo único que
// avisa esta regla.
// eslint-disable-next-line react-refresh/only-export-components
export const dict = {
  es: {
    'nav.home': 'Inicio',
    'nav.docs': 'Docs',
    'nav.faq': 'FAQ',
    'nav.developers': 'Extensiones',
    'nav.license': 'Licencia',
    'nav.github': 'GitHub',
    'nav.theme': 'Cambiar tema',
    'nav.lang': 'Cambiar idioma',

    'hero.badge': 'Freeware · sin anuncios · sin cuentas',
    'hero.v2': 'PrismHub versión 2 ya está acá',
    'hero.stat.version': 'última versión',
    'download.latest': 'Última versión:',
    'v2.eyebrow': 'Beta · probala hoy',
    'v2.title': 'versión 2',
    'v2.desc': 'Una PrismHub totalmente nueva, rehecha para cada aparato. Cada plataforma avanza con su propia versión: acá ves cuál es la última de cada una.',
    'v2.try': 'Probar la versión 2',
    'v2.more': 'Saber más',
    'v2.soon': 'En camino',
    'v2.soonDesc': 'La versión 2 para celulares y tablets se está preparando.',
    'v2.linuxDesc': 'Se habilita cuando esté comprobado que funciona.',
    'v2.new.title': 'Diseño nuevo',
    'v2.new.desc': 'Inicio, fichas, reproductor, biblioteca y ajustes rehechos, con perfiles para cada persona.',
    'v2.fast.title': 'Más rápida',
    'v2.fast.desc': 'Lo que tocás responde primero y las pantallas aparecen completas.',
    'v2.each.title': 'Hecha para cada pantalla',
    'v2.each.desc': 'En la PC, con mouse y teclado. En el televisor, una app propia para el control, un mando de consola o un teclado y un ratón.',
    'v2.fixes.title': 'Muchas correcciones',
    'v2.fixes.desc': 'Menos cortes, mensajes que dicen qué pasó y tus datos siempre en tu aparato. Sigue en beta y mejora con cada versión.',
    'hero.title.1': 'Todo tu contenido,',
    'hero.title.2': 'una sola app nativa.',
    'hero.subtitle':
      'Anime, películas y series, mangas, cómics y canales en vivo, desde extensiones que instalás con un toque. Sin cuentas, sin anuncios.',
    'hero.cta.download': 'Descargar PrismHub',
    'hero.cta.windows': 'Instalar en Windows',
    'hero.cta.linux': 'Instalar en Linux',
    'hero.cta.android': 'Android: próximamente',
    'hero.cta.source': 'El proyecto en GitHub',
    'hero.stat.extensions': 'extensiones activas',
    'hero.stat.platforms': 'disponible hoy',
    'hero.stat.license': 'licencia',

    'platforms.windows': 'Windows',
    'platforms.linux': 'Linux',
    'platforms.android': 'Android · celular y tablet',
    'platforms.androidTv': 'Televisores',
    'platforms.tv': 'Televisor',
    'platforms.tvDesc': 'Android TV, Google TV, Fire TV y TV Box, con una app hecha para usar con el control. Desde Android 7.',
    'platforms.unverified': 'Sin verificar',
    'platforms.unverifiedDesc': 'Todavía no se probó en Linux. Por ahora no se puede instalar: se habilita cuando esté verificado que funciona.',
    'platforms.install': 'Instalar',
    'platforms.new': 'NUEVO',

    'features.eyebrow': 'Por qué PrismHub',
    'features.title': 'Todo lo que trae, sin vueltas',
    'features.f1.title': 'El contenido no está incrustado en la app',
    'features.f1.desc':
      'El contenido es de cada sitio de internet y de quienes lo crearon: PrismHub no lo aloja ni le cambia el nombre. Cada fuente es una extensión de prism+ que se conecta a ese sitio, siempre con su nombre y su dirección reales. Sitios nuevos y arreglos llegan actualizando el catálogo, sin esperar una versión nueva de la app.',
    'features.f2.title': 'Nativo de verdad',
    'features.f2.desc':
      'Flutter compilado a binario en cada plataforma — no es una página web empaquetada. Arranca rápido y usa la memoria que el aparato realmente tiene.',
    'features.f3.title': 'Varios servidores por episodio',
    'features.f3.desc':
      'Si uno falla, cambiar al siguiente es un solo toque: el reproductor ya trae la lista completa que declaró la extensión, no hay que salir a buscarla.',
    'features.f4.title': 'Descargá y mirá sin conexión',
    'features.f4.desc':
      'Bajá episodios y capítulos sueltos o temporadas enteras, eligiendo servidor y calidad, y miralos o leelos sin internet desde la misma app.',
    'features.f5.title': 'Perfiles, y tu progreso en tu aparato',
    'features.f5.desc':
      'Varios perfiles en el mismo aparato, cada uno con su historial y sus favoritos, con PIN si querés. Sin cuentas ni servidores propios que guarden qué mirás.',
    'features.f6.title': 'Extensiones abiertas, sin caja negra',
    'features.f6.desc':
      'prism+, el repositorio oficial de extensiones, es público y MIT: cualquiera puede leer exactamente qué hace cada extensión con el sitio al que se conecta, o proponer una nueva.',

    'showcase.eyebrow': 'La app, tal cual se ve',
    'showcase.title': 'En tu PC y en tu televisor',
    'showcase.desc':
      'Capturas reales de la app, sin retoques. Elegí dónde y qué zona querés ver.',

    'requirements.eyebrow': 'Antes de instalar',
    'requirements.tvDesc':
      'Android TV, Google TV, Fire TV y TV Box. La app de televisor es otra, hecha liviana a propósito para aparatos con poca memoria.',
    'requirements.tvNote':
      'Con Android 6 o anterior no se instala. Samsung (Tizen), LG (webOS) y Roku no son Android: ahí hace falta conectar un Fire TV, un TV Box o un Chromecast con Google TV.',
    'requirements.tvTip':
      'Conectá el televisor por cable de red o cerca del router: lo que no descargaste se transmite en vivo, y un wifi débil se nota como cortes. La app ajusta la calidad a tu conexión, y también podés bajarla vos desde el reproductor. Y si la imagen sale cortada en los bordes, se acomoda en Ajustes → Pantalla.',
    'requirements.title': 'Requisitos',
    'requirements.desc':
      'Los umbrales de abajo son los mismos que usa la app para decidir cuánta calidad pedir y cuántos procesos mantener vivos — no un número de marketing.',
    'requirements.min': 'Mínimos',
    'requirements.rec': 'Recomendados',
    'requirements.os': 'Sistema',
    'requirements.ram': 'Memoria',
    'requirements.cpu': 'Procesador',
    'requirements.storage': 'Espacio en disco',
    'requirements.note':
      'Por debajo de los mínimos la app sigue andando: baja la calidad de vídeo, decodifica imágenes más chicas y suelta lo que no se está usando con más agresividad. No hay un piso que la deje afuera.',
    'requirements.tipTitle': 'Para que ande lo más fluido posible',
    'requirements.tip':
      'Cumplir los recomendados no alcanza si la conexión a internet es inestable: lo que no descargaste se transmite en vivo desde cada sitio, así que un corte o una red lenta se nota como lag aunque la PC sobre. El resto es trabajo nuestro: la app tiene que andar fluida y estable aunque la PC esté con otras cosas abiertas, jugando o lo que sea — por eso cada versión trae mejoras de rendimiento reales, no solo funciones nuevas.',

    'download.beforeTitle': 'Antes de instalar',
    'download.eyebrow': 'Descargar',
    'download.title': 'Instalalo en tu PC o en tu televisor',
    'download.version': 'Versión',
    'download.size': 'Tamaño',
    'download.notes': 'Ver notas de la versión',
    'download.betaZone': 'Beta',
    'download.betaZoneDesc': 'Probado, y todavía en pulido activo.',
    'download.releases': 'Todas las versiones en GitHub Releases →',

    'footer.tagline': 'Anime, películas, mangas, cómics y canales en vivo — en una sola app. Gratis, nativa, sin anuncios.',
    'footer.product': 'Producto',
    'footer.install': 'Instalar',
    'footer.project': 'Proyecto',
    'footer.source': 'Proyecto en GitHub',
    'footer.extensionsRepo': 'Extensiones (prism+)',
    'footer.reportBug': 'Reportar un bug',
    'footer.allReleases': 'Releases en GitHub',
    'nav.menu': 'Navegación',
    'footer.fiestas': '¡Felices fiestas de parte de PrismHub!',
    'platforms.soon': 'Próximamente',
    'platforms.soonDesc': 'La app para celulares y tablets se está rediseñando. Por ahora no se puede instalar: vuelve cuando esté terminado y probado.',
    'features.f7.title': 'Un buscador para todo',
    'features.f7.desc': 'Busca en todas tus extensiones a la vez y entiende lo que escribís aunque falten tildes, mayúsculas o signos.',
    'features.f8.title': 'Seguí donde quedaste',
    'features.f8.desc': 'Cada episodio recuerda el minuto en que lo dejaste, y al terminar uno el siguiente arranca solo desde el principio.',
    'features.f9.title': 'Se actualiza desde adentro',
    'features.f9.desc': 'Cuando sale una versión nueva, la app avisa y se actualiza con un botón. Con las extensiones es igual: te dice cuál tiene una versión nueva y se actualiza ahí mismo.',
    'showcase.zoom': 'Ver en grande',
    'zones.eyebrow': 'Zonas',
    'zones.title': 'Cada cosa en su lugar',
    'zones.desc': 'La app separa el contenido en zonas. Las fuentes de cada una salen en vivo del catálogo de prism+: si se suma una extensión, aparece acá sola.',
    'zones.anime': 'Anime',
    'zones.anime.desc': 'Series y películas de anime, con varios servidores por episodio.',
    'zones.peliculas': 'Películas y series',
    'zones.peliculas.desc': 'Cine y series de acción real, con audio latino cuando la fuente lo trae.',
    'zones.mangas': 'Mangas',
    'zones.mangas.desc': 'Manga, manhwa y manhua, con lector propio y elección de idioma cuando la fuente tiene varios. En Windows.',
    'zones.comics': 'Cómics',
    'zones.comics.desc': 'Cómics occidentales, en su propia zona y con el mismo lector. En Windows.',
    'zones.envivo': 'En vivo',
    'zones.envivo.desc': 'Canales y agenda de partidos, con favoritos y su propio reproductor.',
    'zones.one': '1 fuente',
    'zones.many': '{n} fuentes',
    'zones.loading': 'Leyendo el catálogo…',
    'download.nextZone': 'Lo que viene',
    'download.nextDesc': 'La versión 2 ya está en Windows y en televisores. Cada una avanza con su propia versión. Android vuelve rediseñado más adelante y Linux espera a estar verificado.',
  },
  en: {
    'nav.home': 'Home',
    'nav.docs': 'Docs',
    'nav.faq': 'FAQ',
    'nav.developers': 'Extensions',
    'nav.license': 'License',
    'nav.github': 'GitHub',
    'nav.theme': 'Toggle theme',
    'nav.lang': 'Change language',

    'hero.badge': 'Freeware · no ads · no accounts',
    'hero.v2': 'PrismHub version 2 is here',
    'hero.stat.version': 'latest version',
    'download.latest': 'Latest version:',
    'v2.eyebrow': 'Beta · try it today',
    'v2.title': 'version 2',
    'v2.desc': 'A completely new PrismHub, rebuilt for each device. Every platform moves with its own version: here is the latest one for each.',
    'v2.try': 'Try version 2',
    'v2.more': 'Learn more',
    'v2.soon': 'On its way',
    'v2.soonDesc': 'Version 2 for phones and tablets is being prepared.',
    'v2.linuxDesc': 'It opens up once we have checked that it works.',
    'v2.new.title': 'New design',
    'v2.new.desc': 'Home, details, player, library and settings rebuilt, with a profile for each person.',
    'v2.fast.title': 'Faster',
    'v2.fast.desc': 'What you press responds first, and screens show up complete.',
    'v2.each.title': 'Made for each screen',
    'v2.each.desc': 'On PC, with mouse and keyboard. On TV, its own app for the remote, a game controller or a keyboard and mouse.',
    'v2.fixes.title': 'Many fixes',
    'v2.fixes.desc': 'Fewer interruptions, messages that say what happened, and your data always on your device. Still in beta and improving with every version.',
    'hero.title.1': 'All your content,',
    'hero.title.2': 'one native app.',
    'hero.subtitle':
      'Anime, movies and series, manga, comics and live channels, from extensions you install with one tap. No accounts, no ads.',
    'hero.cta.download': 'Download PrismHub',
    'hero.cta.windows': 'Install on Windows',
    'hero.cta.linux': 'Install on Linux',
    'hero.cta.android': 'Android: coming soon',
    'hero.cta.source': 'The project on GitHub',
    'hero.stat.extensions': 'active extensions',
    'hero.stat.platforms': 'available today',
    'hero.stat.license': 'license',

    'platforms.windows': 'Windows',
    'platforms.linux': 'Linux',
    'platforms.android': 'Android · phone and tablet',
    'platforms.androidTv': 'TVs',
    'platforms.tv': 'TV',
    'platforms.tvDesc': 'Android TV, Google TV, Fire TV and TV boxes, with an app made for the remote. Android 7 and up.',
    'platforms.unverified': 'Not verified',
    'platforms.unverifiedDesc': "It hasn't been tested on Linux yet. It can't be installed for now: it will be enabled once it's verified to work.",
    'platforms.install': 'Install',
    'platforms.new': 'NEW',

    'features.eyebrow': 'Why PrismHub',
    'features.title': 'Everything it does, no fluff',
    'features.f1.title': "Content isn't baked into the app",
    'features.f1.desc':
      "Content belongs to each website on the internet and to the people who made it: PrismHub doesn't host it or rename it. Each source is a prism+ extension that connects to that site, always under its real name and address. New sites and fixes ship by updating the catalog, with no need to wait for a new app version.",
    'features.f2.title': 'Actually native',
    'features.f2.desc':
      'Flutter compiled to a binary on every platform — not a packaged web page. Starts fast and uses the memory the device actually has.',
    'features.f3.title': 'Several servers per episode',
    'features.f3.desc':
      "If one goes down, switching to the next is a single tap: the player already has the full list the extension declared, no need to go looking for it.",
    'features.f4.title': 'Download and watch offline',
    'features.f4.desc':
      'Grab single episodes and chapters or whole seasons, picking server and quality, and watch or read them without internet, right in the app.',
    'features.f5.title': 'Profiles, and your progress on your device',
    'features.f5.desc':
      'Several profiles on the same device, each with its own history and favorites, with a PIN if you want. No accounts, no servers of ours tracking what you watch.',
    'features.f6.title': 'Open extensions, no black box',
    'features.f6.desc':
      "prism+, the official extensions repository, is public and MIT: anyone can read exactly what each extension does with the site it connects to, or propose a new one.",

    'showcase.eyebrow': 'The app, as it looks',
    'showcase.title': 'On your PC and on your TV',
    'showcase.desc':
      'Real screenshots of the app, untouched. Pick the device and the zone you want to see.',

    'requirements.eyebrow': 'Before installing',
    'requirements.tvDesc':
      "Android TV, Google TV, Fire TV and TV boxes. The TV app is a separate one, made light on purpose for devices with little memory.",
    'requirements.tvNote':
      "It can't be installed on Android 6 or older. Samsung (Tizen), LG (webOS) and Roku don't run Android: those need a Fire TV, a TV box or a Chromecast with Google TV plugged in.",
    'requirements.tvTip':
      'Use a network cable or keep the TV close to the router: whatever you haven\'t downloaded streams live, and weak Wi-Fi shows up as stutter. The app adjusts the quality to your connection, and you can also lower it yourself from the player. And if the picture is cut off at the edges, fix it in Settings → Display.',
    'requirements.title': 'Requirements',
    'requirements.desc':
      "The thresholds below are the same ones the app uses to decide how much quality to request and how many processes to keep alive — not a marketing figure.",
    'requirements.min': 'Minimum',
    'requirements.rec': 'Recommended',
    'requirements.os': 'OS',
    'requirements.ram': 'Memory',
    'requirements.cpu': 'Processor',
    'requirements.storage': 'Disk space',
    'requirements.note':
      "Below the minimum the app still runs: it lowers video quality, decodes smaller images and releases what's not in use more aggressively. There's no floor that locks you out.",
    'requirements.tipTitle': 'For the smoothest experience',
    'requirements.tip':
      'Meeting the recommended specs isn\'t enough if the internet connection is unstable: whatever you haven\'t downloaded streams live from each site, so a drop or a slow network shows up as lag even on a capable PC. The rest is on us: the app has to stay smooth and stable even with other heavy things running, gaming or whatever else — that\'s why every release ships real performance improvements, not just new features.',

    'download.beforeTitle': 'Before installing',
    'download.eyebrow': 'Download',
    'download.title': 'Install it on your PC or TV',
    'download.version': 'Version',
    'download.size': 'Size',
    'download.notes': 'View release notes',
    'download.betaZone': 'Beta',
    'download.betaZoneDesc': 'Tested, and still being actively polished.',
    'download.releases': 'All versions on GitHub Releases →',

    'footer.tagline': 'Anime, movies, manga, comics and live channels — in one app. Free, native, no ads.',
    'footer.product': 'Product',
    'footer.install': 'Install',
    'footer.project': 'Project',
    'footer.source': 'Project on GitHub',
    'footer.extensionsRepo': 'Extensions (prism+)',
    'footer.reportBug': 'Report a bug',
    'footer.allReleases': 'Releases on GitHub',
    'nav.menu': 'Navigation',
    'footer.fiestas': 'Happy holidays from PrismHub!',
    'platforms.soon': 'Coming soon',
    'platforms.soonDesc': 'The phone and tablet app is being redesigned. It can\'t be installed for now: it comes back once it\'s finished and tested.',
    'features.f7.title': 'One search for everything',
    'features.f7.desc': 'Searches all your extensions at once and understands what you type even without accents, capitals or punctuation.',
    'features.f8.title': 'Pick up where you left off',
    'features.f8.desc': 'Every episode remembers the minute you stopped at, and when one ends the next starts on its own from the beginning.',
    'features.f9.title': 'Updates from inside',
    'features.f9.desc': 'When a new version ships, the app tells you and updates with one button. Extensions work the same way: it tells you which one has a new version and updates it right there.',
    'showcase.zoom': 'View larger',
    'zones.eyebrow': 'Zones',
    'zones.title': 'Everything in its place',
    'zones.desc': 'The app splits content into zones. Each one\'s sources come live from the prism+ catalog: when an extension is added, it shows up here on its own.',
    'zones.anime': 'Anime',
    'zones.anime.desc': 'Anime series and movies, with several servers per episode.',
    'zones.peliculas': 'Movies & series',
    'zones.peliculas.desc': 'Live-action movies and series, with Latin Spanish audio when the source has it.',
    'zones.mangas': 'Manga',
    'zones.mangas.desc': 'Manga, manhwa and manhua, with a built-in reader and a language picker when the source has several. On Windows.',
    'zones.comics': 'Comics',
    'zones.comics.desc': 'Western comics, in their own zone with the same reader. On Windows.',
    'zones.envivo': 'Live',
    'zones.envivo.desc': 'Channels and a match schedule, with favorites and their own player.',
    'zones.one': '1 source',
    'zones.many': '{n} sources',
    'zones.loading': 'Reading the catalog…',
    'download.nextZone': 'What\'s next',
    'download.nextDesc': 'Version 2 is out on Windows and on TVs. Each one moves at its own pace. Android comes back redesigned later, and Linux waits until it\'s verified.',
  },
} as const;

export type DictKey = keyof (typeof dict)['es'];

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'es';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'es' || saved === 'en') return saved;
  // PrismHub nació en español (assets/i18n/es.json es la fuente en la app);
  // el navegador solo decide para quien nunca lo dijo.
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es';
}

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: DictKey) => string } | null>(
  null,
);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readInitialLang);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const t = (key: DictKey) => dict[lang][key] ?? dict.es[key] ?? key;

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang debe usarse dentro de LangProvider');
  return ctx;
}
