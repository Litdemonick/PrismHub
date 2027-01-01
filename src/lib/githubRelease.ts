import { useEffect, useState } from 'react';

export const REPO = 'Litdemonick/PrismHub';
// Respaldo para cuando useLatestRelease() todavía no contestó o no
// encuentra nada — este repo recién empieza a recibir releases, así que
// hasta que llegue la primera acá, esto es lo único que hay para mostrar.
// Actualizar a mano cada vez que cambie la última versión real publicada.
// Cada plataforma va por su lado: esta es la de Windows.
export const APP_VERSION = 'v2.0.4';
export const TV_VERSION = 'v2.0.11';
/** Cómo se llama esa versión de Windows en la lista de publicaciones: lleva
 * «-pc» porque v2.0.4, a secas, ya es una de televisor. */
const ETIQUETA_WINDOWS = `${APP_VERSION}-pc`;

export type ReleaseAsset = { name: string; browser_download_url: string; size: number };
export type ReleaseInfo = {
  tag: string;
  htmlUrl: string;
  body?: string;
  publishedAt?: string;
  windows?: ReleaseAsset;
  linux?: ReleaseAsset;
  android?: ReleaseAsset;
  androidUniversal?: ReleaseAsset;
  androidArm64?: ReleaseAsset;
  androidArmv7?: ReleaseAsset;
  androidX64?: ReleaseAsset;
  tv?: ReleaseAsset;
};

/** El código de Downloader (go.aftvnews.com) para instalar en un televisor.
 * Apunta a `latest/download/PrismHub-TV.apk`, así que no cambia con cada
 * versión. Vacío: la página muestra solo la dirección. */
export const CODIGO_DOWNLOADER = '7107978';
/** La dirección corta que se escribe con el control: public/tv/index.html. */
export const DIRECCION_TV = 'litdemonick.github.io/PrismHub/tv';

export type DownloadPlatform = 'windows' | 'linux' | 'android';
export type AndroidVariant = 'auto' | 'arm64-v8a' | 'armeabi-v7a' | 'x86_64';

const fallbackAssetNames = {
  windows: `PrismHub-setup-${ETIQUETA_WINDOWS}.exe`,
  linux: `PrismHub-${APP_VERSION}-linux-x64.tar.gz`,
  // Sin la version adentro: estos son el respaldo para cuando no se puede
  // consultar la API de GitHub, y con la version clavada apuntaban a una
  // publicacion vieja (o inexistente) en cuanto salia una nueva. Los nombres
  // fijos los resuelve "latest" siempre a la ultima.
  androidUniversal: `PrismHub-android-universal.apk`,
  androidArm64: `PrismHub-android-arm64-v8a.apk`,
  androidArmv7: `PrismHub-android-armeabi-v7a.apk`,
  androidX64: `PrismHub-android-x86_64.apk`,
};

function latestDownloadUrl(assetName: string) {
  return `https://github.com/${REPO}/releases/latest/download/${assetName}`;
}

export const fallbackDownloads = {
  // A SU versión y no a «latest»: la última puede ser solo de televisor.
  windows: `https://github.com/${REPO}/releases/download/${ETIQUETA_WINDOWS}/${fallbackAssetNames.windows}`,
  linux: latestDownloadUrl(fallbackAssetNames.linux),
  androidUniversal: latestDownloadUrl(fallbackAssetNames.androidUniversal),
  androidArm64: latestDownloadUrl(fallbackAssetNames.androidArm64),
  androidArmv7: latestDownloadUrl(fallbackAssetNames.androidArmv7),
  androidX64: latestDownloadUrl(fallbackAssetNames.androidX64),
  tv: latestDownloadUrl('PrismHub-TV.apk'),
};

export function formatDate(iso?: string, lang: 'es' | 'en' = 'es') {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString(lang === 'en' ? 'en-US' : 'es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatSize(bytes?: number) {
  if (!bytes) return '';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(0)} MB`;
}

function assetsToRelease(data: {
  tag_name: string;
  html_url: string;
  body?: string;
  published_at?: string;
  assets?: ReleaseAsset[];
}): ReleaseInfo {
  const assets: ReleaseAsset[] = data.assets || [];
  const find = (re: RegExp) => assets.find((a) => re.test(a.name));
  // Los APK de televisor ("PrismHub-TV…"; "androidtv" en los releases viejos)
  // tienen su propia página: se excluyen de la búsqueda de APK de teléfono.
  const esDeTv = (nombre: string) => /androidtv|PrismHub-TV/i.test(nombre);
  const buscarApk = (re: RegExp) =>
    assets.find((a) => re.test(a.name) && !esDeTv(a.name));
  const androidArm64 = buscarApk(/arm64-v8a.*\.apk$/i);
  const androidArmv7 = buscarApk(/armeabi-v7a.*\.apk$/i);
  const androidX64 = buscarApk(/x86_64.*\.apk$/i);
  // El universal primero: trae las tres arquitecturas adentro, asi que es el
  // que anda en cualquier aparato. Un stick de 32 bits rechaza el arm64 con
  // "esta app no es compatible con la TV", y desde la pagina no hay forma de
  // saber que procesador tiene quien descarga.
  const androidUniversal = buscarApk(/android-universal\.apk$/i);
  return {
    // Sin el «-pc» con que se publica la de Windows: eso es para la lista.
    tag: data.tag_name.replace(/-pc$/, ''),
    htmlUrl: data.html_url,
    body: data.body,
    publishedAt: data.published_at,
    windows: find(/setup.*\.exe$/i) || find(/\.exe$/i) || find(/windows.*\.zip$/i),
    linux: find(/linux.*\.tar\.gz$/i),
    android: androidUniversal || androidArm64 || androidArmv7 || androidX64 ||
        buscarApk(/\.apk$/i),
    androidUniversal,
    androidArm64,
    androidArmv7,
    androidX64,
    tv: find(/^PrismHub-TV\.apk$/i),
  };
}

export function detectAndroidVariant(): AndroidVariant {
  if (typeof navigator === 'undefined') return 'arm64-v8a';
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('x86_64') || ua.includes('x64')) return 'x86_64';
  if (ua.includes('x86')) return 'x86_64';
  if (ua.includes('armeabi-v7a') || ua.includes('armv7')) return 'armeabi-v7a';
  return 'arm64-v8a';
}

export type DetectedPlatform = 'windows' | 'linux' | 'android' | 'unknown';

/** Con qué SO llega quien mira la página — para que el botón principal de
 * "Instalar" mande directo a la página de ESE sistema, en vez de dejar que
 * cada uno adivine cuál de las cuatro tarjetas es la suya. */
export function detectPlatform(): DetectedPlatform {
  if (typeof navigator === 'undefined') return 'unknown';
  const ua = navigator.userAgent.toLowerCase();
  // Android antes que Linux: el user agent de Android SIEMPRE incluye
  // "linux" además de "android" (el kernel lo es), así que probar Linux
  // primero clasificaría cualquier celular como PC de escritorio.
  if (ua.includes('android')) return 'android';
  if (ua.includes('win')) return 'windows';
  if (ua.includes('linux')) return 'linux';
  return 'unknown';
}

export function getAndroidAsset(
  release?: ReleaseInfo | null,
  variant: AndroidVariant = 'auto',
) {
  // 'auto' es el botón PRINCIPAL — el que recomendamos sin que nadie tenga
  // que saber qué procesador tiene. Ahí siempre gana el universal: es el
  // único que anda en cualquier arquitectura Y en Android TV sin adivinar
  // nada. Los específicos (arm64-v8a/armeabi-v7a/x86_64) solo se ofrecen
  // como "otras arquitecturas" más abajo, para quien prefiere el archivo
  // más chico y ya sabe cuál le corresponde.
  if (variant === 'auto') {
    return release?.androidUniversal || release?.androidArm64 || release?.android;
  }
  if (variant === 'x86_64') return release?.androidX64 || release?.androidArm64 || release?.android;
  if (variant === 'armeabi-v7a') return release?.androidArmv7 || release?.androidArm64 || release?.android;
  return release?.androidArm64 || release?.android;
}

export function getAndroidDownloadHref(
  release?: ReleaseInfo | null,
  variant: AndroidVariant = 'auto',
) {
  // OJO: se le pasa `variant` TAL CUAL a getAndroidAsset, sin resolver
  // 'auto' acá antes — esa resolución temprana era el bug: convertía
  // 'auto' en un arco concreto ("arm64-v8a") ANTES de que getAndroidAsset
  // pudiera ver que era el caso "auto" y ofrecer el universal primero. El
  // universal terminaba sin usarse nunca, aunque estuviera disponible.
  const asset = getAndroidAsset(release, variant);
  if (asset?.browser_download_url) return asset.browser_download_url;
  if (variant === 'auto') return fallbackDownloads.androidUniversal;
  if (variant === 'x86_64') return fallbackDownloads.androidX64;
  if (variant === 'armeabi-v7a') return fallbackDownloads.androidArmv7;
  return fallbackDownloads.androidArm64;
}

export function getDirectDownloadHref(
  release: ReleaseInfo | null | undefined,
  platform: DownloadPlatform,
) {
  if (platform === 'android') return getAndroidDownloadHref(release);
  return release?.[platform]?.browser_download_url || fallbackDownloads[platform];
}

/** Últimas N releases publicadas (para mostrar historial/changelog real en
 * vez de texto escrito a mano que se desactualiza en cada versión nueva). */
export function useReleases(limit = 2) {
  const [releases, setReleases] = useState<ReleaseInfo[] | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.github.com/repos/${REPO}/releases?per_page=${limit}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: unknown[]) => {
        if (cancelled) return;
        setReleases(
          (data as Parameters<typeof assetsToRelease>[0][]).map(assetsToRelease),
        );
      })
      .catch(() => {
        if (!cancelled) setReleases([]);
      });
    return () => {
      cancelled = true;
    };
  }, [limit]);
  return releases;
}

/** La última versión que trae el archivo de ESA plataforma.
 *
 * Una versión puede salir para un solo sistema (la 2.0.4 es solo para
 * televisores): la más nueva de todas no trae entonces el instalador de
 * Windows, y el botón quedaba apuntando a un archivo que no existe. */
export function useLatestRelease(plataforma: 'windows' | 'tv' = 'windows') {
  const releases = useReleases(20);
  return releases?.find((r) => r[plataforma]) ?? releases?.[0] ?? null;
}

/** El índice de prism+, pedido UNA sola vez por carga de la página: la cuenta
 * del héroe y las zonas lo leen del mismo pedido en vez de bajarlo dos veces. */
let indice: Promise<EntradaDelIndice[]> | null = null;
function traerIndice() {
  indice ??= fetch('https://raw.githubusercontent.com/Litdemonick/prism-plus/main/index.json')
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((data) => (Array.isArray(data) ? data : data.extensions || []) as EntradaDelIndice[])
    .catch((e) => {
      // Si falló, el próximo componente que lo pida vuelve a intentar.
      indice = null;
      throw e;
    });
  return indice;
}

/** Cuenta real de extensiones del repo oficial (no un número fijo en el código
 * que se desactualiza solo — se lee el catálogo real en cada carga). */
export function useExtensionCount() {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    let cancelled = false;
    traerIndice()
      .then((lista) => {
        if (!cancelled) setCount(lista.length);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return count;
}

/** Estrellas del repo en GitHub — mismo criterio que useExtensionCount: se
 * lee en cada carga, no un número escrito a mano que se queda viejo. */
export function useGithubStars() {
  const [stars, setStars] = useState<number | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.github.com/repos/${REPO}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: { stargazers_count?: number }) => {
        if (cancelled) return;
        if (typeof data.stargazers_count === 'number') setStars(data.stargazers_count);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return stars;
}

/** La arquitectura REAL del celular, si el navegador la dice.
 *
 * Chrome para Android la informa por Client Hints
 * (`navigator.userAgentData.getHighEntropyValues`): `architecture` "arm" y
 * `bitness` "64" es un celular de 64 bits, que es casi todo desde 2017. Con
 * eso el botón principal ofrece el APK de 64 bits (~46 MB) en vez del
 * universal (~127 MB): casi un tercio, y una descarga de 127 MB es la que
 * se quedaba trabada a mitad de camino en conexiones lentas o en el
 * navegador de adentro de otras apps (reportado en vivo).
 *
 * Si el navegador no lo dice (Firefox, Samsung Internet viejo, un
 * televisor), devuelve null y se ofrece el universal, que anda en todos: no
 * se adivina nunca por el user agent. */
export function useArquitecturaAndroid(): AndroidVariant | null {
  const [arq, setArq] = useState<AndroidVariant | null>(null);
  useEffect(() => {
    let cancelled = false;
    type UaData = {
      getHighEntropyValues?: (h: string[]) => Promise<{ architecture?: string; bitness?: string }>;
    };
    const ua = (navigator as Navigator & { userAgentData?: UaData }).userAgentData;
    if (!ua?.getHighEntropyValues) return;
    ua.getHighEntropyValues(['architecture', 'bitness'])
      .then((v) => {
        if (cancelled) return;
        const a = (v.architecture || '').toLowerCase();
        const b = v.bitness || '';
        if (a === 'arm' && b === '64') setArq('arm64-v8a');
        else if (a === 'arm' && b === '32') setArq('armeabi-v7a');
        else if (a === 'x86' && b === '64') setArq('x86_64');
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return arq;
}

export type ZonaDelCatalogo = 'anime' | 'peliculas' | 'mangas' | 'comics' | 'envivo';
export type CatalogoPorZona = Record<ZonaDelCatalogo, string[]>;

type EntradaDelIndice = {
  name: string;
  type?: string;
  contentKind?: string;
  // En el índice llega a veces como texto ("false"/"true") y no como
  // booleano: un texto no vacío es verdadero en JS y escondía extensiones
  // normales (ManhwaWeb, ShadeManga). Por eso se compara explícito.
  nsfw?: boolean | string;
};

const esAdulto = (e: EntradaDelIndice) => e.nsfw === true || e.nsfw === 'true';

/** En qué zonas de la app aparece una extensión, con la MISMA lectura que
 * hace la app de `type` y `contentKind` del índice de prism+.
 *
 * Lo marcado como +18 (`nsfw`) no se lista nunca en la web: ni el nombre ni
 * la cuenta por zona. La cifra total del héroe sí lo incluye, porque es el
 * número real de extensiones del catálogo. */
function zonasDe(e: EntradaDelIndice): ZonaDelCatalogo[] {
  if (esAdulto(e)) return [];
  const tipo = e.type ?? '';
  const clase = e.contentKind ?? '';
  if (tipo === 'live') return ['envivo'];
  const zonas: ZonaDelCatalogo[] = [];
  const esVideo = tipo === 'bangumi' || tipo === 'mixed';
  const esLectura = tipo === 'manga' || tipo === 'mixedReading' || tipo === 'mixed';
  if (esVideo && clase === 'accion-real') zonas.push('peliculas');
  else if (esVideo) zonas.push('anime');
  if (esLectura) {
    if (clase === 'comic') zonas.push('comics');
    else if (clase === 'manga-y-comic') zonas.push('mangas', 'comics');
    else zonas.push('mangas');
  }
  return zonas;
}

/** El catálogo real de prism+, repartido por zona — leído en cada carga, no
 * una lista escrita a mano que se queda vieja cuando se suma una extensión. */
export function useCatalogoPorZona() {
  const [porZona, setPorZona] = useState<CatalogoPorZona | null>(null);
  useEffect(() => {
    let cancelled = false;
    traerIndice()
      .then((lista) => {
        if (cancelled) return;
        const vacio: CatalogoPorZona = { anime: [], peliculas: [], mangas: [], comics: [], envivo: [] };
        for (const e of lista) for (const z of zonasDe(e)) vacio[z].push(e.name);
        for (const z of Object.keys(vacio) as ZonaDelCatalogo[]) vacio[z].sort((a, b) => a.localeCompare(b));
        setPorZona(vacio);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return porZona;
}
