import { motion } from 'motion/react';
import { Download, Info, ListChecks, ShieldAlert, RefreshCw, Trash2, HardDrive, Gamepad2, Wifi } from 'lucide-react';
import Layout from '../components/Layout';
import { AndroidTvIcon } from '../components/PlatformIcons';
import RequirementsTable from '../components/RequirementsTable';
import { useLang } from '../lib/i18n';
import {
  TV_VERSION,
  CODIGO_DOWNLOADER,
  DIRECCION_TV,
  fallbackDownloads,
  formatSize,
  useLatestRelease,
} from '../lib/githubRelease';

const copy = {
  es: {
    title: 'Instalar en el televisor',
    where: 'Android TV · Google TV · Fire TV · TV Box — desde Android 7',
    beta: 'Es una beta: la app de televisor es nueva y todavía no se probó en cada marca y modelo. Si algo falla en el tuyo, contanos qué aparato es.',
    codeTitle: 'Código de Downloader',
    urlTitle: 'O esta dirección',
    same: 'Siempre baja la última versión para televisor.',
    button: 'Descargar el APK de televisor',
    stepsTitle: 'Con Downloader, paso a paso',
    steps: [
      'En el televisor, instalá la app «Downloader» (de AFTVnews) desde la tienda del aparato.',
      'Dale permiso para instalar apps: Ajustes → Seguridad (en Fire TV: Mi Fire TV → Opciones para desarrolladores) → Instalar apps desconocidas → Downloader.',
      'Abrí Downloader y escribí el código de arriba.',
      'Cuando termine de bajar, elegí Instalar.',
      'Abrí PrismHub, creá tu perfil y activá las extensiones que quieras.',
    ],
    controlTitle: 'Con qué se maneja',
    control: 'Con el control del televisor, un mando de PlayStation, Xbox, Nintendo o genérico, o un teclado y un ratón, por Bluetooth o por USB. En Ajustes → Control se ve qué hay conectado y qué hace cada botón, se puede cambiar, y si tu control no es conocido le enseñás a la app cuál es cada uno.',
    netTitle: 'Con internet lento',
    net: 'La app guarda más video por delante y ajusta la calidad a tu conexión. En Ajustes hay un probador que mide la velocidad que llega de verdad al televisor.',
    spaceTitle: 'Si no se instala: el espacio',
    space: 'Dejá alrededor de 1 GB libre en el televisor. Aunque la app pesa poco, Android se guarda un espacio propio y, si falta, la instalación falla sin decir por qué. Lo que más ocupa suelen ser los APK viejos: en Downloader, entrá a «Files» y borrá los que ya instalaste.',
    usbTitle: 'Sin Downloader',
    usb: 'Descargá el APK en otro aparato, pasalo a un pendrive y abrilo desde el explorador de archivos del televisor.',
    updateTitle: 'Actualizar',
    update: 'La app avisa cuando hay una versión nueva y se actualiza desde Ajustes. También sirve repetir los mismos pasos: se instala encima, sin perder nada. Solo si venís de una versión anterior a la 2.0.3 se empieza de cero, porque esta es otra app.',
    removeTitle: 'Desinstalar',
    remove: 'Desde la misma app, a partir de la 2.0.4: Ajustes → Sistema → Desinstalar PrismHub. Borra la app con todo lo que guardó en el televisor.',
    brandsTitle: 'Dónde no se puede',
    brands: 'Los televisores que no son Android no pueden instalar APK: Samsung (Tizen), LG (webOS) y Roku. Ahí hace falta conectar un Fire TV, un TV Box o un Chromecast con Google TV.',
  },
  en: {
    title: 'Install on your TV',
    where: 'Android TV · Google TV · Fire TV · TV boxes — Android 7 and up',
    beta: "It's a beta: the TV app is new and hasn't been tested on every brand and model yet. If something fails on yours, tell us which device it is.",
    codeTitle: 'Downloader code',
    urlTitle: 'Or this address',
    same: 'It always downloads the latest TV version.',
    button: 'Download the TV APK',
    stepsTitle: 'With Downloader, step by step',
    steps: [
      'On the TV, install the "Downloader" app (by AFTVnews) from the device\'s store.',
      'Allow it to install apps: Settings → Security (on Fire TV: My Fire TV → Developer options) → Install unknown apps → Downloader.',
      'Open Downloader and type the code above.',
      'When the download finishes, choose Install.',
      'Open PrismHub, create your profile and turn on the extensions you want.',
    ],
    controlTitle: 'What you can use it with',
    control: 'The TV remote, a PlayStation, Xbox, Nintendo or generic controller, or a keyboard and mouse, over Bluetooth or USB. Settings → Control shows what is connected and what each button does, lets you change it, and if your controller is not known you can teach the app each button.',
    netTitle: 'On slow internet',
    net: 'The app keeps more video ready ahead and adjusts the quality to your connection. Settings has a test that measures the speed that really reaches the TV.',
    spaceTitle: "If it won't install: storage",
    space: 'Leave about 1 GB free on the TV. The app is small, but Android keeps some space for itself and, when it runs short, the install fails without saying why. Old APKs often take up the most: in Downloader, open "Files" and delete the ones you already installed.',
    usbTitle: 'Without Downloader',
    usb: "Download the APK on another device, copy it to a USB drive and open it from the TV's file manager.",
    updateTitle: 'Updating',
    update: 'The app tells you when there is a new version and updates from Settings. Repeating these steps works too: it installs on top and nothing is lost. Only when coming from a version before 2.0.3 you start fresh, because this is a different app.',
    removeTitle: 'Uninstalling',
    remove: 'From the app itself, 2.0.4 and up: Settings → System → Uninstall PrismHub. It removes the app and everything it saved on the TV.',
    brandsTitle: "Where it can't be installed",
    brands: "TVs that don't run Android can't install APKs: Samsung (Tizen), LG (webOS) and Roku. Those need a Fire TV, a TV box or a Chromecast with Google TV plugged in.",
  },
} as const;

export default function AndroidTv() {
  const { lang } = useLang();
  const c = copy[lang];
  const release = useLatestRelease('tv');
  const apk = release?.tv;

  return (
    <Layout>
      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-xl lg:max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-xl"
          >
            <div className="mb-3 flex items-center justify-center gap-2.5">
              <span style={{ color: 'var(--accent)' }}>
                <AndroidTvIcon className="h-6 w-6" />
              </span>
              <h1 className="text-spectrum-anim font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">{c.title}</h1>
            </div>
            <p className="mb-6 text-center text-xs" style={{ color: 'var(--text-faint)' }}>{c.where}</p>

            <div className="surface mb-6 flex items-start gap-3 rounded-2xl px-6 py-5">
              <Info className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{c.beta}</p>
            </div>

            <div className="surface mb-4 rounded-2xl px-6 py-6 text-center">
              {CODIGO_DOWNLOADER && (
                <>
                  <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--accent)' }}>{c.codeTitle}</p>
                  <p className="mb-4 mt-1 font-mono text-4xl font-bold tracking-widest">{CODIGO_DOWNLOADER}</p>
                </>
              )}
              <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--accent)' }}>{c.urlTitle}</p>
              <p className="mt-1 break-words font-mono text-base font-bold sm:text-lg">{DIRECCION_TV}</p>
              <p className="mt-3 text-xs" style={{ color: 'var(--text-faint)' }}>{c.same}</p>
            </div>

            <a
              href={fallbackDownloads.tv}
              className="btn-prisma flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>
                {c.button} · {release?.tag ?? TV_VERSION}
                {apk?.size ? ` · ${formatSize(apk.size)}` : ''}
              </span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="mt-8 grid gap-4 lg:grid-cols-2"
          >
            <div className="surface rounded-2xl px-6 py-5 lg:col-span-2">
              <div className="mb-4 flex items-center gap-2">
                <ListChecks className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold">{c.stepsTitle}</h2>
              </div>
              <ol className="flex flex-col gap-3 text-xs leading-relaxed">
                {c.steps.map((paso, i) => (
                  <li key={paso} className="flex items-start gap-3">
                    <span
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold"
                      style={{ background: 'var(--surface-2)', color: 'var(--accent)' }}
                    >
                      {i + 1}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>{paso}</span>
                  </li>
                ))}
              </ol>
            </div>
            <Dato icono={<Gamepad2 className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />} titulo={c.controlTitle} cuerpo={c.control} />
            <Dato icono={<Wifi className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />} titulo={c.netTitle} cuerpo={c.net} />
            <Dato icono={<HardDrive className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />} titulo={c.spaceTitle} cuerpo={c.space} />
            <Dato icono={<Download className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />} titulo={c.usbTitle} cuerpo={c.usb} />
            <Dato icono={<RefreshCw className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />} titulo={c.updateTitle} cuerpo={c.update} />
            <Dato icono={<Trash2 className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />} titulo={c.removeTitle} cuerpo={c.remove} />
            <Dato icono={<ShieldAlert className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />} titulo={c.brandsTitle} cuerpo={c.brands} ancho />
          </motion.div>

          <div className="mt-14">
            <RequirementsTable solo="tv" />
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Dato({ icono, titulo, cuerpo, ancho = false }: { icono: React.ReactNode; titulo: string; cuerpo: string; ancho?: boolean }) {
  return (
    <div className={`surface rounded-2xl px-6 py-5 ${ancho ? 'lg:col-span-2' : ''}`}>
      <div className="mb-2 flex items-center gap-2">
        {icono}
        <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold">{titulo}</h2>
      </div>
      <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{cuerpo}</p>
    </div>
  );
}
