import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Gauge, Layers, ShieldCheck, Tv } from 'lucide-react';
import { useLang } from '../../lib/i18n';
import { APP_VERSION, TV_VERSION, formatDate, useLatestRelease } from '../../lib/githubRelease';
import { WindowsIcon, LinuxIcon, AndroidIcon, AndroidTvIcon } from '../PlatformIcons';
import { fadeUp } from '../../lib/animaciones';
import { Eyebrow } from './comun';

/** El anuncio de la versión 2 y en qué versión va cada plataforma: salen por
 * separado, así que «la última» no es la misma para todas. */
export default function VersionDos() {
  const { t, lang } = useLang();
  const windows = useLatestRelease();
  const tv = useLatestRelease('tv');

  const mejoras = [
    { Icono: Layers, titulo: t('v2.new.title'), texto: t('v2.new.desc') },
    { Icono: Gauge, titulo: t('v2.fast.title'), texto: t('v2.fast.desc') },
    { Icono: Tv, titulo: t('v2.each.title'), texto: t('v2.each.desc') },
    { Icono: ShieldCheck, titulo: t('v2.fixes.title'), texto: t('v2.fixes.desc') },
  ];

  return (
    <section id="version-2" className="scroll-mt-20 px-5 py-16 md:px-10 md:py-20">
      <motion.div {...fadeUp} className="surface relative mx-auto max-w-6xl overflow-hidden rounded-[28px] p-6 sm:p-10">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>{t('v2.eyebrow')}</Eyebrow>
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            PrismHub <span className="text-spectrum-anim">{t('v2.title')}</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-muted)' }}>
            {t('v2.desc')}
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Plataforma
            icono={<WindowsIcon className="h-5 w-5" />}
            nombre={t('platforms.windows')}
            version={windows?.tag ?? APP_VERSION}
            detalle={formatDate(windows?.publishedAt, lang) || 'Windows 10 / 11'}
            accion={t('v2.try')}
            to="/windows"
          />
          <Plataforma
            icono={<AndroidTvIcon className="h-5 w-5" />}
            nombre={t('platforms.androidTv')}
            version={tv?.tag ?? TV_VERSION}
            detalle={formatDate(tv?.publishedAt, lang) || 'Android TV · Fire TV'}
            accion={t('v2.try')}
            to="/tv"
          />
          <Plataforma
            icono={<AndroidIcon className="h-5 w-5" />}
            nombre={t('platforms.android')}
            version={t('v2.soon')}
            detalle={t('v2.soonDesc')}
            accion={t('v2.more')}
            to="/android"
            espera
          />
          <Plataforma
            icono={<LinuxIcon className="h-5 w-5" />}
            nombre={t('platforms.linux')}
            version={t('platforms.unverified')}
            detalle={t('v2.linuxDesc')}
            accion={t('v2.more')}
            to="/linux"
            espera
          />
        </div>

        <div className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {mejoras.map(({ Icono, titulo, texto }) => (
            <div key={titulo}>
              <Icono className="mb-3 h-5 w-5" style={{ color: 'var(--accent)' }} aria-hidden />
              <h3 className="text-sm font-bold">{titulo}</h3>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {texto}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Plataforma({
  icono,
  nombre,
  version,
  detalle,
  accion,
  to,
  espera = false,
}: {
  icono: ReactNode;
  nombre: string;
  version: string;
  detalle: string;
  accion: string;
  to: string;
  espera?: boolean;
}) {
  return (
    <Link
      to={to}
      className="group flex flex-col rounded-3xl border p-5 transition-colors hover:border-[var(--accent)]"
      style={{ borderColor: 'var(--border-strong)', background: 'color-mix(in srgb, var(--surface-2) 55%, transparent)' }}
    >
      <span className="flex min-h-12 items-center gap-3 text-sm font-semibold">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          style={
            espera
              ? { background: 'var(--surface-2)', color: 'var(--text-faint)' }
              : { background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', color: '#fff' }
          }
        >
          {icono}
        </span>
        {nombre}
      </span>
      <span
        className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold"
        style={{ color: espera ? 'var(--text-muted)' : 'var(--text)' }}
      >
        {version}
      </span>
      <span className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-faint)' }}>
        {detalle}
      </span>
      <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold" style={{ color: espera ? 'var(--text-muted)' : 'var(--accent)' }}>
        {espera && <Clock className="h-4 w-4" aria-hidden />}
        {accion}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}
