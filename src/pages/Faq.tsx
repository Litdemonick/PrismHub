import { useMemo, useState, type ComponentType } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Search, MessageSquarePlus, RefreshCw, Trash2 } from 'lucide-react';
import { fadeUp } from '../lib/animaciones';
import Layout from '../components/Layout';
import { WindowsIcon, AndroidTvIcon, LinuxIcon, AndroidIcon } from '../components/PlatformIcons';
import { CODIGO_DOWNLOADER, DIRECCION_TV } from '../lib/githubRelease';
import { useLang } from '../lib/i18n';

// Los comandos y el orden del menú (1 Instalar, 2 Actualizar, 3 Desinstalar,
// 4 Salir) son los mismos que arman install.ps1 e install.sh — si esos
// cambian, estos pasos se desactualizan y hay que revisarlos junto con ellos.
const winCommand = 'irm https://raw.githubusercontent.com/Litdemonick/PrismHub/main/install/install.ps1 | iex';

/** Limpia lo que se escribe en el buscador antes de usarlo para filtrar o
 * para armar el enlace a GitHub Issues.
 *
 * ── Qué hace de verdad, y qué no ─────────────────────────────────────────
 *
 * Esto es un buscador que compara texto EN EL NAVEGADOR contra una lista
 * fija de preguntas — no hay ningún servidor, ninguna base de datos, ninguna
 * consulta que se arme con lo que se escribe acá. No hay "inyección SQL"
 * posible porque no hay SQL en ningún lado del sitio: sería agregar un
 * candado a una puerta que no existe.
 *
 * Lo que sí hace falta, y esto SÍ es real:
 *   · Sacar caracteres de control y espacios invisibles (ancho cero, marcas
 *     direccionales) — no aportan nada a una búsqueda y pueden verse como
 *     basura si terminan en la URL del issue de GitHub.
 *   · Colapsar espacios repetidos.
 *   · Poner un tope de largo, para que un pegado accidental de texto enorme
 *     no arme un enlace roto.
 *   · Y al construir el enlace de GitHub, `encodeURIComponent` — eso es lo
 *     que de verdad evita un link malformado o que alguien "escape" de la
 *     URL con caracteres especiales.
 */
function sanitizeQuery(raw: string): string {
  return raw
    .normalize('NFC')
    // \p{Cc} = caracteres de control, \p{Cf} = formato invisible (espacios
    // de ancho cero, marcas direccionales, marca de orden de bytes). Ninguno
    // de los dos aporta a una busqueda ni deberia llegar a la URL del issue.
    .replace(/[\p{Cc}\p{Cf}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 200);
}

const copy = {
  es: {
    title: 'Preguntas frecuentes',
    searchPlaceholder: 'Buscar en las preguntas...',
    noResultsTitle: 'No encontramos nada con eso',
    noResultsDesc: 'Puede que la respuesta todavía no esté acá. Contanos tu pregunta, sugerencia, error o mejora en GitHub Issues y la revisamos.',
    noResultsButton: 'Escribir en GitHub Issues',
    faqs: [
      {
        q: '¿Qué es PrismHub?',
        a: 'Una aplicación nativa para ver anime, películas y series, seguir canales en vivo y, en Windows, leer mangas y cómics. Hoy se instala en Windows y en televisores; Android se está rediseñando y Linux todavía está sin verificar. El contenido es de cada sitio de internet y de quienes lo crearon; las extensiones de prism+, el repositorio oficial, solo se conectan a esos sitios, y cada una muestra siempre de dónde viene, con su nombre real.',
      },
      {
        q: '¿En qué sistemas se puede instalar?',
        a: 'Hoy, en Windows 10 y 11 (64 bits), por consola o con el instalador .exe, y en televisores con Android TV, Google TV, Fire TV o TV Box (desde Android 7). Android se está rediseñando y vuelve cuando esté terminado y probado. Linux todavía está sin verificar y por ahora no se puede instalar.',
      },
      {
        q: '¿En qué idioma está el contenido?',
        a: 'El catálogo de prism+ está enfocado en contenido en español, con soporte también en inglés por ahora. La idea es sumar más idiomas con el tiempo, a medida que el catálogo crece.',
      },
      {
        q: '¿De dónde salen las extensiones? ¿Puedo agregar mi propio repositorio?',
        a: 'De un solo lugar: prism+, el repositorio oficial, que ya viene configurado — no hay que agregar ni configurar nada. Ese equipo mantiene y firma las extensiones, pero el contenido sigue siendo de cada sitio: la extensión lleva su nombre y su dirección reales. No es algo que el usuario instale por su cuenta desde otro repositorio.',
      },
      {
        q: '¿Puedo escribir mi propia extensión?',
        a: 'No para uso personal — instalarla por tu cuenta no es una opción soportada. Si programás y te falta un sitio, se puede proponer como código en el repositorio de prism+ (ver la sección Extensiones) para que, si se acepta, pase a formar parte del catálogo oficial para todos.',
      },
      {
        q: '¿Es código abierto?',
        a: 'La app es freeware de código cerrado: gratis para usar, pero el código fuente no se publica. Lo que sí es público y abierto (MIT) es prism+, el repositorio de extensiones — la parte que de verdad habla con cada sitio se puede leer entera.',
      },
      {
        q: '¿Qué pasa si un servidor no funciona?',
        a: 'Las extensiones de prism+ devuelven una lista de servidores alternativos para el mismo episodio. Si el que estás usando falla, el reproductor reintenta ese mismo un par de veces por las dudas, pero cambiar a otro es una elección tuya — un toque en el botón "Servidor" y listo, sin tener que salir del episodio ni buscar de nuevo.',
      },
      {
        q: '¿Necesito internet todo el tiempo?',
        a: 'Para ver o buscar contenido nuevo, sí: se transmite en vivo desde cada sitio. Pero podés descargar episodios y capítulos (eligiendo servidor y calidad) y verlos o leerlos sin conexión desde la sección Descargas. Sin internet, la app te avisa en vez de quedarse esperando y te muestra lo que ya descargaste.',
      },
      {
        q: '¿Cómo actualizo la app?',
        a: 'Si ya la tenés instalada, la propia app te avisa cuando hay una versión nueva y te ofrece actualizar con un botón, sin salir de ahí. Si preferís hacerlo por consola o bajando el instalador de nuevo, también funciona — es la misma versión, dos caminos.',
      },
      {
        q: '¿Cómo la desinstalo?',
        a: 'En Windows, desde Configuración → Aplicaciones, o con el mismo comando de instalación, que abre un menú con la opción Desinstalar. En el televisor, desde la propia app (2.0.4 o más nueva): Ajustes → Sistema → Desinstalar PrismHub. Se borra también todo lo que guardó.',
      },
      {
        q: 'Windows bloqueó o borró el instalador, ¿está infectado?',
        a: 'No. El .exe todavía no tiene firma digital (ese certificado cuesta dinero, y el proyecto no cobra nada), así que un antivirus puede marcarlo como "desconocido" al primer intento — es un falso positivo común en software nuevo sin firmar, no un virus. Revisá Seguridad de Windows → Protección contra virus y amenazas → Historial de protección, y restauralo desde ahí. Más detalle en la página de instalación de Windows.',
      },
      {
        q: '¿PrismHub cobra algo o guarda mis datos?',
        a: 'No. No hay cuentas, ni pagos, ni servidores propios registrando qué mirás — el historial, los favoritos y los perfiles viven en el aparato donde los usás. Las extensiones, que son las que hablan con cada sitio, son públicas: se puede leer exactamente qué piden y a dónde.',
      },
      {
        q: '¿Por qué confiar en PrismHub si no tiene firma digital todavía?',
        a: 'Porque la parte que habla con cada sitio —las extensiones de prism+— es pública y se puede leer entera, y la app no pide cuentas, datos ni pagos. La firma digital es un trámite pago que todavía no se hizo, no una garantía de seguridad en sí misma. Si algo te parece raro, el soporte está abierto: Issues, Discord o correo.',
      },
    ],
    tutorialsTitle: 'Tutoriales paso a paso',
    tutorials: [
      {
        Icon: WindowsIcon,
        title: 'Instalar en Windows por consola',
        steps: [
          'Abrí PowerShell (buscalo en el menú Inicio, no hace falta abrirlo como administrador).',
          `Pegá este comando y presioná Enter: ${winCommand}`,
          'Esperá a que se descargue el instalador — va a mostrar un menú.',
          'Elegí la opción [1] Instalar.',
          'Si falta el Visual C++ Redistributable, el instalador lo detecta y lo instala solo, sin pedir nada más.',
        ],
      },
      {
        Icon: AndroidTvIcon,
        title: 'Instalar en el televisor',
        steps: [
          'En la tienda del televisor, instalá «Downloader» (de AFTVnews) y dale permiso para instalar apps desconocidas.',
          `Abrí Downloader y escribí ${CODIGO_DOWNLOADER ? `el código ${CODIGO_DOWNLOADER} o la dirección ` : ''}${DIRECCION_TV}`,
          'Cuando termine de bajar, elegí Instalar.',
          'Abrí PrismHub, creá tu perfil y elegí tus extensiones.',
        ],
      },
      {
        Icon: LinuxIcon,
        title: 'Linux: sin verificar',
        steps: [
          'Todavía no se probó que PrismHub funcione en Linux, así que por ahora no se puede instalar.',
          'Cuando esté verificado, acá va a estar el comando de instalación.',
        ],
      },
      {
        Icon: AndroidIcon,
        title: 'Android: en rediseño',
        steps: [
          'La app de Android se está rediseñando, así que por ahora no se puede instalar desde la página.',
          'Cuando el rediseño esté terminado y probado, acá van a estar los pasos para instalarla.',
        ],
      },
      {
        Icon: RefreshCw,
        title: 'Actualizar a la última versión',
        steps: [
          'Si ya la tenés instalada y abierta: la propia app avisa cuando hay una versión nueva y ofrece actualizar con un botón, ahí mismo.',
          'Por consola en Windows: corré el mismo comando de instalación de arriba y elegí la opción [2] Actualizar en el menú.',
          'En el televisor: Ajustes → Sistema → Versión y actualizaciones.',
          'Cada plataforma tiene su propia versión: la última de Windows y la de televisores pueden no ser la misma.',
        ],
      },
      {
        Icon: Trash2,
        title: 'Desinstalar',
        steps: [
          'En Windows: corré el mismo comando de instalación y elegí la opción [3] Desinstalar en el menú, o desde Configuración → Aplicaciones.',
          'En el televisor: abrí PrismHub y andá a Ajustes → Sistema → Desinstalar PrismHub (desde la 2.0.4), o a los ajustes del televisor → Aplicaciones → PrismHub → Desinstalar.',
        ],
      },
    ],
  },
  en: {
    title: 'Frequently asked questions',
    searchPlaceholder: 'Search the questions...',
    noResultsTitle: "We couldn't find anything for that",
    noResultsDesc: "The answer might not be here yet. Tell us your question, suggestion, bug or improvement idea on GitHub Issues and we'll take a look.",
    noResultsButton: 'Open a GitHub Issue',
    faqs: [
      {
        q: 'What is PrismHub?',
        a: 'A native app for watching anime, movies and series, following live channels and, on Windows, reading manga and comics. Today it installs on Windows and on TVs; Android is being redesigned and Linux isn\'t verified yet. Content belongs to each website on the internet and to the people who made it; prism+ extensions, from the official repository, only connect to those sites, and each one always shows where it comes from, under its real name.',
      },
      {
        q: 'Which systems can I install it on?',
        a: "Today, Windows 10 and 11 (64-bit), via console or with the .exe installer, and TVs with Android TV, Google TV, Fire TV or a TV box (Android 7 and up). Android is being redesigned and comes back once it's finished and tested. Linux isn't verified yet and can't be installed for now.",
      },
      {
        q: 'What language is the content in?',
        a: "The prism+ catalog is focused on Spanish-language content, with English also supported for now. The plan is to add more languages over time as the catalog grows.",
      },
      {
        q: 'Where do extensions come from? Can I add my own repository?',
        a: "From a single place: prism+, the official repository, already configured out of the box — nothing to add or set up. That team maintains and signs the extensions, but the content still belongs to each site: every extension carries the site's real name and address. It's not something a user installs on their own from a different repository.",
      },
      {
        q: 'Can I write my own extension?',
        a: "Not for personal use — installing it yourself isn't a supported option. If you code and a site is missing, it can be proposed as code in the prism+ repository (see the Extensions section) so that, if accepted, it becomes part of the official catalog for everyone.",
      },
      {
        q: 'Is it open source?',
        a: "The app is closed-source freeware: free to use, but the source code isn't published. What is public and open (MIT) is prism+, the extensions repository — the part that actually talks to each site can be read in full.",
      },
      {
        q: "What happens if a server doesn't work?",
        a: 'prism+ extensions return a list of alternate servers for the same episode. If the one you\'re using fails, the player retries it a couple of times just in case, but switching to another one is your call — one tap on the "Server" button and that\'s it, no need to leave the episode or search again.',
      },
      {
        q: 'Do I need internet all the time?',
        a: "To watch or search for new content, yes: it streams live from each site. But you can download episodes and chapters (picking server and quality) and watch or read them offline from the Downloads section. Without internet, the app tells you instead of hanging and shows you what you've already downloaded.",
      },
      {
        q: 'How do I update the app?',
        a: "If it's already installed, the app itself notifies you when a new version is out and offers to update with a button, without leaving it. If you'd rather do it via console or by downloading the installer again, that works too — same version, two paths.",
      },
      {
        q: 'How do I uninstall it?',
        a: 'On Windows, from Settings → Apps, or with the same install command, which opens a menu with an Uninstall option. On TV, from the app itself (2.0.4 or newer): Settings → System → Uninstall PrismHub. Everything it saved is deleted too.',
      },
      {
        q: 'Windows blocked or deleted the installer — is it infected?',
        a: "No. The .exe doesn't have a digital signature yet (that certificate costs money, and the project charges nothing), so an antivirus may flag it as \"unknown\" on first try — a common false positive for new unsigned software, not a virus. Check Windows Security → Virus & threat protection → Protection history, and restore it from there. More detail on the Windows install page.",
      },
      {
        q: 'Does PrismHub charge anything or store my data?',
        a: "No. There are no accounts, no payments, and no servers of ours logging what you watch — history, favorites and profiles live on the device you use them on. Extensions, the part that talks to each site, are public: you can read exactly what they request and where.",
      },
      {
        q: "Why trust PrismHub if it doesn't have a digital signature yet?",
        a: "Because the part that talks to each site —the prism+ extensions— is public and can be read in full, and the app asks for no accounts, data or payments. A digital signature is a paid step that hasn't happened yet, not a security guarantee in itself. If something looks off, support is open: Issues, Discord or email.",
      },
    ],
    tutorialsTitle: 'Step-by-step tutorials',
    tutorials: [
      {
        Icon: WindowsIcon,
        title: 'Install on Windows via console',
        steps: [
          'Open PowerShell (search for it in the Start menu — no need to run it as administrator).',
          `Paste this command and press Enter: ${winCommand}`,
          "Wait for the installer to download — it'll show a menu.",
          'Choose option [1] Install.',
          "If the Visual C++ Redistributable is missing, the installer detects it and installs it on its own, no extra prompts.",
        ],
      },
      {
        Icon: AndroidTvIcon,
        title: 'Install on your TV',
        steps: [
          "From the TV's store, install \"Downloader\" (by AFTVnews) and allow it to install unknown apps.",
          `Open Downloader and type ${CODIGO_DOWNLOADER ? `the code ${CODIGO_DOWNLOADER} or the address ` : ''}${DIRECCION_TV}`,
          'When the download finishes, choose Install.',
          'Open PrismHub, create your profile and pick your extensions.',
        ],
      },
      {
        Icon: LinuxIcon,
        title: 'Linux: not verified',
        steps: [
          "PrismHub hasn't been tested on Linux yet, so it can't be installed for now.",
          "Once it's verified, the install command will be here.",
        ],
      },
      {
        Icon: AndroidIcon,
        title: 'Android: being redesigned',
        steps: [
          "The Android app is being redesigned, so it can't be installed from the site for now.",
          "Once the redesign is finished and tested, the install steps will be here.",
        ],
      },
      {
        Icon: RefreshCw,
        title: 'Update to the latest version',
        steps: [
          "If it's already installed and open: the app itself notifies you when a new version is out and offers to update with a button, right there.",
          'Via console on Windows: run the same install command above and choose option [2] Update in the menu.',
          'On TV: Settings → System → Version and updates.',
          'Each platform has its own version: the latest one for Windows and for TVs may not be the same.',
        ],
      },
      {
        Icon: Trash2,
        title: 'Uninstall',
        steps: [
          'On Windows: run the same install command and choose option [3] Uninstall in the menu, or go to Settings → Apps.',
          'On TV: open PrismHub and go to Settings → System → Uninstall PrismHub (2.0.4 and up), or to the TV settings → Apps → PrismHub → Uninstall.',
        ],
      },
    ],
  },
} as const;

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div layout className="surface overflow-hidden rounded-2xl">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-medium md:text-base"
      >
        <span>{question}</span>
        <ChevronDown
          className={`ml-4 h-4 w-4 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          style={{ color: 'var(--accent)' }}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div
              className="whitespace-pre-line border-t px-6 pb-5 pt-3 text-xs leading-relaxed md:text-sm"
              style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
            >
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function TutorialItem({
  Icon,
  title,
  steps,
}: {
  Icon: ComponentType<{ className?: string }>;
  title: string;
  steps: readonly string[];
}) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div layout className="surface overflow-hidden rounded-2xl">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 px-6 py-4 text-left text-sm font-medium md:text-base"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ background: 'var(--surface-2)', color: 'var(--accent)' }}>
          <Icon className="h-4 w-4" />
        </span>
        <span className="flex-1">{title}</span>
        <ChevronDown
          className={`h-4 w-4 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          style={{ color: 'var(--accent)' }}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="steps"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <ol
              className="flex flex-col gap-3 border-t px-6 pb-5 pt-4 text-xs leading-relaxed md:text-sm"
              style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
            >
              {steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
                    style={{ background: 'color-mix(in srgb, var(--accent) 16%, transparent)', color: 'var(--accent)' }}
                  >
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Faq() {
  const { lang } = useLang();
  const c = copy[lang];
  const [query, setQuery] = useState('');

  const cleanQuery = sanitizeQuery(query);

  const filtered = useMemo(() => {
    if (!cleanQuery) return c.faqs;
    const needle = cleanQuery.toLowerCase();
    return c.faqs.filter(
      (faq) => faq.q.toLowerCase().includes(needle) || faq.a.toLowerCase().includes(needle),
    );
  }, [c.faqs, cleanQuery]);

  const issueUrl = `https://github.com/Litdemonick/PrismHub/issues/new?${new URLSearchParams({
    title: cleanQuery,
    body: lang === 'es'
      ? `Pregunta, sugerencia, error o mejora relacionada:\n\n> ${cleanQuery}\n\n(No encontré esto en el FAQ del sitio.)`
      : `Question, suggestion, bug or improvement related to:\n\n> ${cleanQuery}\n\n(I couldn't find this in the site FAQ.)`,
  }).toString()}`;

  // El buscador, arriba de las preguntas.
  const buscador = (
    <div className="surface flex items-center gap-3 rounded-2xl px-4 py-3">
      <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={c.searchPlaceholder}
        aria-label={c.searchPlaceholder}
        maxLength={200}
        className="w-full bg-transparent text-sm placeholder:opacity-60"
      />
    </div>
  );

  return (
    <Layout>
      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-spectrum-anim mb-6 text-center font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight md:text-4xl"
          >
            {c.title}
          </motion.h1>

          <div className="mx-auto max-w-4xl">
          <div className="mb-8">{buscador}</div>
          <div className="flex flex-col gap-3">
            {filtered.map((faq, i) => (
              <motion.div
                key={faq.q}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: Math.min(i * 0.05, 0.3) }}
              >
                <FaqItem question={faq.q} answer={faq.a} />
              </motion.div>
            ))}
          </div>

          {cleanQuery.length > 0 && filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="surface flex flex-col items-center gap-3 rounded-2xl px-6 py-8 text-center"
            >
              <MessageSquarePlus className="h-6 w-6" style={{ color: 'var(--accent)' }} />
              <div>
                <div className="mb-1 text-sm font-semibold">{c.noResultsTitle}</div>
                <div className="text-xs leading-relaxed" style={{ color: 'var(--text-faint)' }}>{c.noResultsDesc}</div>
              </div>
              <a
                href={issueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-prisma mt-1 flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {c.noResultsButton}
              </a>
            </motion.div>
          )}

          <motion.h2
            {...fadeUp}
           
            className="text-spectrum-anim mb-4 mt-14 text-center font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight md:text-3xl"
          >
            {c.tutorialsTitle}
          </motion.h2>
          <div className="flex flex-col gap-3">
            {c.tutorials.map((tut, i) => (
              <motion.div
                key={tut.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: Math.min(i * 0.05, 0.3) }}
              >
                <TutorialItem Icon={tut.Icon} title={tut.title} steps={tut.steps} />
              </motion.div>
            ))}
          </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
