import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { BookOpen, CircleHelp, House, Puzzle, Scale, type LucideIcon } from 'lucide-react';
import { useLang, type DictKey } from '../lib/i18n';
import { subirSiYaEstas } from '../lib/navegacion';

/** La navegación del celular, abajo y al alcance del pulgar, como en una
 * app de Android: cinco destinos con ícono y nombre, y una pastilla que se
 * desliza hasta el activo.
 *
 * Solo en pantallas chicas (en tablet y PC manda la barra de arriba).
 * Respeta la zona segura de abajo — la barra de gestos del teléfono — y es
 * de color sólido: un desenfoque sobre el agua que se mueve obligaría al
 * celular a recalcularlo en cada cuadro. */
const DESTINOS: { clave: DictKey; a: string; Icono: LucideIcon }[] = [
  { clave: 'nav.home', a: '/', Icono: House },
  { clave: 'nav.docs', a: '/docs', Icono: BookOpen },
  { clave: 'nav.faq', a: '/faq', Icono: CircleHelp },
  { clave: 'nav.developers', a: '/developers', Icono: Puzzle },
  { clave: 'nav.license', a: '/license', Icono: Scale },
];

export default function BarraInferior() {
  const { t } = useLang();
  const { pathname } = useLocation();

  return (
    <nav
      aria-label={t('nav.menu')}
      className="fixed inset-x-0 bottom-0 z-40 border-t md:hidden"
      style={{
        background: 'color-mix(in srgb, var(--surface) 96%, var(--bg))',
        borderColor: 'var(--border)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <ul className="mx-auto flex max-w-lg items-stretch justify-around px-1">
        {DESTINOS.map(({ clave, a, Icono }) => {
          const activo = pathname === a;
          return (
            <li key={a} className="flex-1">
              <Link
                to={a}
                onClick={() => subirSiYaEstas(pathname, a)}
                aria-current={activo ? 'page' : undefined}
                className="flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors active:opacity-70"
                style={{ color: activo ? 'var(--text)' : 'var(--text-muted)' }}
              >
                <span className="relative flex h-8 w-14 items-center justify-center">
                  {activo && (
                    <motion.span
                      layoutId="pastilla-inferior"
                      className="absolute inset-0 rounded-full"
                      style={{ background: 'color-mix(in srgb, var(--accent) 24%, transparent)' }}
                      transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                    />
                  )}
                  <Icono className="relative h-5 w-5" style={{ color: activo ? 'var(--accent)' : undefined }} />
                </span>
                <span className="max-w-full truncate px-0.5">{t(clave)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
