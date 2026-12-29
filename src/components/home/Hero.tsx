import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, GitFork, Clock } from 'lucide-react';
import { useLang } from '../../lib/i18n';
import { APP_VERSION, TV_VERSION, detectPlatform, useExtensionCount, useLatestRelease } from '../../lib/githubRelease';
import { WindowsIcon, AndroidTvIcon } from '../PlatformIcons';
import Gorrito from '../navidad/Gorrito';
import { esNavidad } from '../../lib/temporada';
import { Eyebrow } from './comun';

const navidad = esNavidad();

/** El logo grande del héroe: el prisma flotando, con un halo que respira y
 * un anillo con los colores del espectro girando muy despacio detrás. */
function PrismaFlotante() {
  const base = import.meta.env.BASE_URL;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      className="relative mx-auto aspect-square w-[min(68vw,300px)] lg:w-[400px]"
      aria-hidden="true"
    >
      <div
        className="halo-respira absolute inset-[8%] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, color-mix(in srgb, var(--accent) 55%, transparent), color-mix(in srgb, var(--accent-2) 30%, transparent) 55%, transparent 72%)' }}
      />
      <div
        className="anillo-gira absolute inset-[4%] rounded-full opacity-60"
        style={{
          background: 'conic-gradient(from 0deg, var(--accent), var(--accent-2), var(--accent-3), var(--accent))',
          mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
          WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
        }}
      />
      <div
        className="anillo-gira absolute inset-[16%] rounded-full opacity-30"
        style={{
          animationDirection: 'reverse',
          animationDuration: '40s',
          border: '1px dashed color-mix(in srgb, var(--text) 40%, transparent)',
        }}
      />
      <div className="logo-flota absolute inset-[20%]">
        <img src={`${base}brand/mark.png`} alt="" className="h-full w-full object-contain drop-shadow-2xl" />
        {navidad && <Gorrito punta="14.7%" ancho="36%" inclinacion={-10} />}
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const { t } = useLang();
  const extensiones = useExtensionCount();
  const release = useLatestRelease();
  const releaseTv = useLatestRelease('tv');
  // El botón principal manda a la página de instrucciones del sistema de
  // quien mira — no descarga de una: la idea es que se lea el aviso antes.
  const plataforma = detectPlatform();

  const aparece = (retraso: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: retraso },
  });

  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-10 md:px-10 md:pt-16 lg:pb-28">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
          <motion.div {...aparece(0)}>
            <Eyebrow>{t('hero.badge')}</Eyebrow>
          </motion.div>

          <motion.button
            type="button"
            {...aparece(0.03)}
            onClick={() => document.getElementById('version-2')?.scrollIntoView({ behavior: 'smooth' })}
            className="mb-5 inline-flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-sm font-semibold transition-colors hover:border-[var(--accent)]"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            <span
              className="rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide"
              style={{ background: 'linear-gradient(110deg, var(--accent), var(--accent-2))', color: '#fff' }}
            >
              {t('platforms.new')}
            </span>
            {t('hero.v2')}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </motion.button>

          <motion.h1
            {...aparece(0.05)}
            className="font-[family-name:var(--font-display)] text-[2.5rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {t('hero.title.1')}
            <br />
            <span className="text-spectrum-anim">{t('hero.title.2')}</span>
          </motion.h1>

          <motion.p
            {...aparece(0.12)}
            className="mt-6 max-w-xl text-balance text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-muted)' }}
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div {...aparece(0.18)} className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {plataforma === 'android' ? (
              <Link
                to="/android"
                className="flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}
              >
                <Clock className="h-4 w-4" />
                {t('hero.cta.android')}
              </Link>
            ) : plataforma === 'windows' ? (
              <Link
                to="/windows"
                className="btn-prisma flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                <Download className="h-4 w-4" />
                {t('hero.cta.windows')}
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => document.getElementById('descargar')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-prisma flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                <Download className="h-4 w-4" />
                {t('hero.cta.download')}
              </button>
            )}
            <a
              href="https://github.com/Litdemonick/PrismHub"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neon flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold hover:scale-[1.03] active:scale-[0.98]"
            >
              <GitFork className="h-4 w-4" />
              {t('hero.cta.source')}
            </a>
          </motion.div>

          {/* Tres datos, todos reales: la cuenta sale del catálogo de prism+,
              la versión de la última publicación del repo, y las plataformas
              son las que hoy se pueden instalar. */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 grid w-full max-w-lg grid-cols-3 gap-3"
          >
            <Dato valor={extensiones != null ? String(extensiones) : '—'} etiqueta={t('hero.stat.extensions')} />
            <Dato
              valor={
                <span className="inline-flex flex-col items-center gap-1 sm:flex-row sm:gap-1.5">
                  <span className="inline-flex gap-1.5">
                    <WindowsIcon className="h-4 w-4" />
                    <AndroidTvIcon className="h-4 w-4" />
                  </span>
                  PC · TV
                </span>
              }
              etiqueta={t('hero.stat.platforms')}
            />
            <Dato
              valor={
                <span className="flex flex-col items-center gap-0.5 text-sm sm:text-base lg:items-start">
                  <span className="inline-flex items-center gap-1.5">
                    <WindowsIcon className="h-3.5 w-3.5" />
                    {release?.tag ?? APP_VERSION}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <AndroidTvIcon className="h-3.5 w-3.5" />
                    {releaseTv?.tag ?? TV_VERSION}
                  </span>
                </span>
              }
              etiqueta={t('hero.stat.version')}
            />
          </motion.div>
        </div>

        <div className="order-1 lg:order-2">
          <PrismaFlotante />
        </div>
      </div>
    </section>
  );
}

function Dato({ valor, etiqueta }: { valor: React.ReactNode; etiqueta: string }) {
  return (
    <div
      className="surface tarjeta-viva min-w-0 rounded-2xl px-2 py-3 text-center sm:px-3 lg:text-left"
    >
      <div className="break-words font-[family-name:var(--font-display)] text-base font-bold leading-tight min-[400px]:text-lg sm:text-xl">{valor}</div>
      <div className="mt-0.5 text-[11px] leading-tight" style={{ color: 'var(--text-faint)' }}>
        {etiqueta}
      </div>
    </div>
  );
}
