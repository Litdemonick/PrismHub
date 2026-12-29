import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Puzzle } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { APP_VERSION, TV_VERSION, useExtensionCount, useLatestRelease } from '../lib/githubRelease';
import { esNavidad } from '../lib/temporada';
import { WindowsIcon, AndroidTvIcon } from './PlatformIcons';
import Gorrito from './navidad/Gorrito';

export default function Footer() {
  const { t } = useLang();
  const navidad = esNavidad();
  // Los mismos datos reales que el inicio: la cuenta sale del índice de
  // prism+ y la versión de la última publicación del repo.
  const extensiones = useExtensionCount();
  const release = useLatestRelease();
  const releaseTv = useLatestRelease('tv');

  const columns = [
    {
      title: t('footer.product'),
      links: [
        { label: t('nav.home'), to: '/' },
        { label: t('nav.docs'), to: '/docs' },
        { label: t('nav.faq'), to: '/faq' },
        { label: t('nav.developers'), to: '/developers' },
      ],
    },
    {
      title: t('footer.install'),
      links: [
        { label: t('platforms.windows'), to: '/windows' },
        { label: t('platforms.androidTv'), to: '/tv' },
        { label: t('footer.allReleases'), to: 'https://github.com/Litdemonick/PrismHub/releases', external: true },
      ],
    },
    {
      title: t('footer.project'),
      links: [
        { label: t('footer.source'), to: 'https://github.com/Litdemonick/PrismHub', external: true },
        { label: t('footer.extensionsRepo'), to: 'https://github.com/Litdemonick/prism-plus', external: true },
        { label: t('nav.license'), to: '/license' },
        { label: t('footer.reportBug'), to: 'https://github.com/Litdemonick/PrismHub/issues', external: true },
      ],
    },
  ];

  return (
    <footer className="relative border-t px-5 pb-8 pt-14 md:px-10" style={{ borderColor: 'var(--border)' }}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="group mb-4 flex items-center gap-3">
              <span className="relative inline-block h-11 w-11">
                <span
                  className="halo-respira absolute -inset-2 rounded-2xl blur-md"
                  style={{ background: 'radial-gradient(circle, color-mix(in srgb, var(--accent) 45%, transparent), transparent 70%)' }}
                  aria-hidden
                />
                <img
                  src={`${import.meta.env.BASE_URL}brand/prismhub.png`}
                  alt="PrismHub"
                  className="relative h-11 w-11 rounded-xl transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105"
                />
                {navidad && <Gorrito punta="24%" ancho="72%" inclinacion={-10} />}
              </span>
              <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight">PrismHub</span>
            </Link>
            <p className="mb-5 max-w-[240px] text-xs leading-relaxed" style={{ color: 'var(--text-faint)' }}>
              {t('footer.tagline')}
            </p>
            <div className="flex max-w-[260px] flex-wrap gap-2">
              <Chip icono={<WindowsIcon className="h-3 w-3" />} texto={`Windows · ${release?.tag ?? APP_VERSION}`} />
              <Chip icono={<AndroidTvIcon className="h-3 w-3" />} texto={`TV · ${releaseTv?.tag ?? TV_VERSION}`} />
              {extensiones != null && (
                <Chip icono={<Puzzle className="h-3 w-3" />} texto={`${extensiones} ${t('hero.stat.extensions')}`} />
              )}
            </div>
            {navidad && (
              <p className="mt-4 text-xs font-medium text-spectrum-anim">{t('footer.fiestas')}</p>
            )}
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <div className="mb-4 text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                {col.title}
              </div>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {'external' in l && l.external ? (
                      <a
                        href={l.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-1 text-[13px] transition-colors hover:text-[var(--text)]"
                        style={{ color: 'var(--text-faint)' }}
                      >
                        {l.label}
                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-70" />
                      </a>
                    ) : (
                      <Link to={l.to} className="text-[13px] transition-colors hover:text-[var(--text)]" style={{ color: 'var(--text-faint)' }}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="spectrum-bar mb-8 opacity-30" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs sm:flex-row" style={{ color: 'var(--text-faint)' }}>
          <span>&copy; 2026 Soul_Of_The_sun · Freeware</span>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Litdemonick"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-dotted underline-offset-4 transition-colors hover:text-[var(--text)]"
            >
              github.com/Litdemonick
            </a>
            <a
              href="https://www.linkedin.com/in/carlos-miranda-89239339b/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-dotted underline-offset-4 transition-colors hover:text-[var(--text)]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Chip({ icono, texto }: { icono: ReactNode; texto: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px]"
      style={{ borderColor: 'var(--border)', color: 'var(--text-muted)', background: 'color-mix(in srgb, var(--surface) 60%, transparent)' }}
    >
      {icono}
      {texto}
    </span>
  );
}
