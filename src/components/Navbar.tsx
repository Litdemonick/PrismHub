import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Moon, Sun, Languages, Star } from 'lucide-react';
import { useTheme } from '../lib/theme';
import { useLang, type DictKey } from '../lib/i18n';
import { useGithubStars } from '../lib/githubRelease';
import { subirSiYaEstas } from '../lib/navegacion';
import Gorrito from './navidad/Gorrito';

const items: { key: DictKey; to: string }[] = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.docs', to: '/docs' },
  { key: 'nav.faq', to: '/faq' },
  { key: 'nav.developers', to: '/developers' },
  { key: 'nav.license', to: '/license' },
];

export default function Navbar({ navidad = false }: { navidad?: boolean }) {
  const { theme, toggle } = useTheme();
  const { lang, setLang, t } = useLang();
  const stars = useGithubStars();
  const { pathname } = useLocation();

  return (
    <nav className="barra-superior sticky top-0 z-30 flex items-center justify-between gap-4 border-b px-5 py-3.5 backdrop-blur-xl md:px-10 md:py-4" style={{ background: 'color-mix(in srgb, var(--bg) 72%, transparent)', borderColor: 'var(--border)' }}>
      <Link to="/" onClick={() => subirSiYaEstas(pathname, '/')} className="group flex items-center gap-2.5 shrink-0">
        <span className="relative block h-9 w-9">
          <img
            src={`${import.meta.env.BASE_URL}brand/prismhub.png`}
            alt="PrismHub"
            className="h-9 w-9 rounded-[10px] shadow-lg transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105"
          />
          {navidad && <Gorrito punta="24%" ancho="72%" inclinacion={-10} />}
        </span>
        <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight">
          PrismHub
        </span>
      </Link>

      <ul className="hidden items-center gap-7 md:flex">
        {items.map((item) => {
          const active = pathname === item.to;
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={() => subirSiYaEstas(pathname, item.to)}
                className="relative py-1 text-sm font-medium transition-colors"
                style={{ color: active ? 'var(--text)' : 'var(--text-muted)' }}
              >
                {t(item.key)}
                {active && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full spectrum-bar" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="hidden items-center gap-2 md:flex">
        <button
          type="button"
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          aria-label={t('nav.lang')}
          title={t('nav.lang')}
          className="btn-neon flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold uppercase tracking-wide"
          style={{ color: 'var(--text-muted)' }}
        >
          <Languages className="h-3.5 w-3.5" />
          {lang}
        </button>
        <button
          type="button"
          onClick={toggle}
          aria-label={t('nav.theme')}
          title={t('nav.theme')}
          className="btn-neon flex h-9 w-9 items-center justify-center rounded-full"
          style={{ color: 'var(--text-muted)' }}
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        <a
          href="https://github.com/Litdemonick/PrismHub"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-neon flex items-center gap-2 rounded-full py-1.5 pl-3 pr-2 text-xs font-semibold hover:scale-[1.03] active:scale-[0.98]"
          style={{ color: 'var(--text)' }}
        >
          {t('nav.github')}
          {stars != null && (
            <span className="flex items-center gap-1" style={{ color: 'var(--accent)' }}>
              <Star className="h-3 w-3 fill-current" />
              {stars}
            </span>
          )}
          <span className="flex h-5 w-5 items-center justify-center rounded-full" style={{ background: 'var(--surface-2)' }}>
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </a>
      </div>

      {/* En el celular los destinos van en la barra de abajo (BarraInferior):
          acá quedan solo idioma y tema, con tamaño cómodo para el dedo. */}
      <div className="flex items-center gap-2 md:hidden">
        <button
          type="button"
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          aria-label={t('nav.lang')}
          className="btn-neon flex h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold uppercase active:scale-95"
          style={{ color: 'var(--text-muted)' }}
        >
          <Languages className="h-4 w-4" />
          {lang}
        </button>
        <button
          type="button"
          onClick={toggle}
          aria-label={t('nav.theme')}
          className="btn-neon flex h-10 w-10 items-center justify-center rounded-full active:scale-95"
          style={{ color: 'var(--text-muted)' }}
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </nav>
  );
}
