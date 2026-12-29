import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, Check, Lock, Clock, Compass } from 'lucide-react';
import DeveloperNote from '../DeveloperNote';
import { WindowsIcon, LinuxIcon, AndroidIcon, AndroidTvIcon } from '../PlatformIcons';
import { useLang } from '../../lib/i18n';
import { APP_VERSION, TV_VERSION, formatSize, useLatestRelease } from '../../lib/githubRelease';
import { Eyebrow } from './comun';
import { fadeUp } from '../../lib/animaciones';

// Se lee una sola vez al cargar el módulo: decide si la versión publicada
// sigue siendo "nueva" (los primeros días), sin llamar Date.now() en cada
// render.
const AL_CARGAR = Date.now();
const DIAS_DE_NUEVO = 3;

export default function Descargas() {
  const { t } = useLang();
  const release = useLatestRelease();
  const releaseTv = useLatestRelease('tv');
  const exe = release?.windows;
  const esNueva =
    !!release?.publishedAt && AL_CARGAR - new Date(release.publishedAt).getTime() < DIAS_DE_NUEVO * 86_400_000;

  return (
    <section id="descargar" className="scroll-mt-20 px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-5xl">
        {/* El aviso va PRIMERO, antes de los botones: que se lea antes de
            llegar a lo que instala algo. */}
        <motion.div {...fadeUp} className="mx-auto mb-16 max-w-3xl">
          <p className="mb-4 text-center text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--accent)' }}>
            {t('download.beforeTitle')}
          </p>
          <DeveloperNote />
        </motion.div>

        <motion.div {...fadeUp} className="mb-10 text-center">
          <Eyebrow>{t('download.eyebrow')}</Eyebrow>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">
            {t('download.title')}
          </h2>
        </motion.div>

        {/* Windows: la única que hoy se instala, en grande. */}
        <motion.div
          {...fadeUp}
          className="relative overflow-hidden rounded-[28px] border p-[1px]"
          style={{ borderColor: 'transparent', background: 'linear-gradient(120deg, var(--accent), var(--accent-2), var(--accent-3))' }}
        >
          <div className="relative flex flex-col gap-8 rounded-[27px] p-7 sm:p-9 md:flex-row md:items-center" style={{ background: 'var(--surface)' }}>
            <div
              className="pointer-events-none absolute -left-16 -top-20 h-60 w-60 rounded-full blur-3xl"
              style={{ background: 'color-mix(in srgb, var(--accent-2) 22%, transparent)' }}
            />
            <div className="relative flex flex-1 items-start gap-5">
              <span
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', color: '#fff' }}
              >
                <WindowsIcon className="h-7 w-7" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold">{t('platforms.windows')}</h3>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                    style={{ background: 'color-mix(in srgb, var(--accent) 16%, transparent)', color: 'var(--accent)' }}
                  >
                    {t('download.betaZone')}
                  </span>
                  {esNueva && (
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                      style={{ background: 'color-mix(in srgb, var(--pine) 18%, transparent)', color: 'var(--pine)' }}
                    >
                      {t('platforms.new')}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
                  {t('download.latest')} {release?.tag ?? APP_VERSION}
                  {exe?.size ? ` · ${formatSize(exe.size)}` : ''} · Windows 10 / 11 · 64 bits
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {t('download.betaZoneDesc')}
                </p>
              </div>
            </div>
            <div className="relative flex shrink-0 items-center gap-2">
              {/* A la página de instrucciones, NO directo al archivo: ahí
                  está el aviso y el método real de instalación. */}
              <Link
                to="/windows"
                className="btn-prisma flex items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                <Download className="h-4 w-4" />
                {t('platforms.install')}
              </Link>
              <a
                href={release?.htmlUrl ?? 'https://github.com/Litdemonick/PrismHub/releases'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Releases"
                className="flex h-12 w-12 items-center justify-center rounded-2xl border transition-colors hover:opacity-80"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Televisores: también se instala, con su propia página. */}
        <motion.div {...fadeUp} className="surface mt-5 flex flex-col gap-6 rounded-3xl p-7 sm:flex-row sm:items-center">
          <span
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
            style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', color: '#fff' }}
          >
            <AndroidTvIcon className="h-6 w-6" />
          </span>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold">{t('platforms.androidTv')}</h3>
              <span
                className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                style={{ background: 'color-mix(in srgb, var(--accent) 16%, transparent)', color: 'var(--accent)' }}
              >
                {t('download.betaZone')}
              </span>
              <span
                className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                style={{ background: 'color-mix(in srgb, var(--pine) 18%, transparent)', color: 'var(--pine)' }}
              >
                {t('platforms.new')}
              </span>
            </div>
            <p className="mt-1.5 font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
              {t('download.latest')} {releaseTv?.tag ?? TV_VERSION}
              {releaseTv?.tv?.size ? ` · ${formatSize(releaseTv.tv.size)}` : ''} · Android 7+ · 32 / 64 bits
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t('platforms.tvDesc')}
            </p>
          </div>
          <Link
            to="/tv"
            className="btn-prisma flex shrink-0 items-center justify-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <Download className="h-4 w-4" />
            {t('platforms.install')}
          </Link>
        </motion.div>

        {/* Las demás: se ven, pero no se pueden instalar, y cada una dice por qué. */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Bloqueada
            Icono={AndroidIcon}
            titulo={t('platforms.android')}
            etiqueta={t('platforms.soon')}
            detalle={t('platforms.soonDesc')}
            IconoEtiqueta={Clock}
            to="/android"
            retraso={0}
          />
          <Bloqueada
            Icono={LinuxIcon}
            titulo={t('platforms.linux')}
            etiqueta={t('platforms.unverified')}
            detalle={t('platforms.unverifiedDesc')}
            IconoEtiqueta={Lock}
            to="/linux"
            retraso={0.07}
          />
        </div>

        <motion.div
          {...fadeUp}
          className="mt-10 flex items-start gap-4 rounded-3xl border border-dashed p-6"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <Compass className="mt-0.5 h-5 w-5 shrink-0" style={{ color: 'var(--accent)' }} />
          <div>
            <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
              {t('download.nextZone')}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t('download.nextDesc')}
            </p>
          </div>
        </motion.div>

        <motion.div {...fadeUp} className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-sm">
          {release?.htmlUrl && (
            <a
              href={release.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold"
              style={{ color: 'var(--accent)' }}
            >
              <Check className="h-4 w-4" />
              {t('download.notes')}
            </a>
          )}
          <a
            href="https://github.com/Litdemonick/PrismHub/releases"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--text-faint)' }}
            className="transition-colors hover:opacity-80"
          >
            {t('download.releases')}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/** Una plataforma que se ve pero no se puede instalar: sin botón de
 * instalar ni enlace de descarga, y con el motivo a la vista. */
function Bloqueada({
  Icono,
  titulo,
  etiqueta,
  detalle,
  IconoEtiqueta,
  to,
  retraso,
}: {
  Icono: typeof WindowsIcon;
  titulo: string;
  etiqueta: string;
  detalle: string;
  IconoEtiqueta: typeof Lock;
  to?: string;
  retraso: number;
}) {
  const contenido = (
    <>
      <div className="mb-4 flex items-center justify-between">
        <span
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ background: 'var(--surface-2)', color: 'var(--text-faint)' }}
        >
          <Icono className="h-5 w-5" />
        </span>
        <span
          className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide"
          style={{ background: 'var(--surface-2)', color: 'var(--text-faint)' }}
        >
          <IconoEtiqueta className="h-3 w-3" />
          {etiqueta}
        </span>
      </div>
      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">{titulo}</h3>
      <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-faint)' }}>
        {detalle}
      </p>
    </>
  );
  return (
    <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: retraso }} aria-disabled="true">
      {to ? (
        <Link to={to} className="surface block h-full rounded-3xl p-6 opacity-80 transition-opacity hover:opacity-100">
          {contenido}
        </Link>
      ) : (
        <div className="surface h-full rounded-3xl p-6 opacity-80">{contenido}</div>
      )}
    </motion.div>
  );
}
