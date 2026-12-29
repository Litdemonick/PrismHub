import { motion } from 'motion/react';
import { WindowsIcon, AndroidTvIcon } from '../PlatformIcons';
import { useLang } from '../../lib/i18n';
import type { Plataforma } from '../../lib/capturas';

/** «Windows | Televisor»: lo usan la galería y los requisitos. */
export default function SelectorDePlataforma({
  id,
  valor,
  alCambiar,
}: {
  id: string;
  valor: Plataforma;
  alCambiar: (p: Plataforma) => void;
}) {
  const { t } = useLang();
  const opciones = [
    { clave: 'windows' as const, Icono: WindowsIcon, texto: t('platforms.windows') },
    { clave: 'tv' as const, Icono: AndroidTvIcon, texto: t('platforms.tv') },
  ];
  return (
    <div className="surface mx-auto mb-6 flex w-fit gap-1 rounded-full p-1" role="group">
      {opciones.map(({ clave, Icono, texto }) => (
        <button
          key={clave}
          type="button"
          aria-pressed={valor === clave}
          onClick={() => alCambiar(clave)}
          className="relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors"
          style={{ color: valor === clave ? '#fff' : 'var(--text-muted)' }}
        >
          {valor === clave && (
            <motion.span
              layoutId={`plataforma-${id}`}
              className="absolute inset-0 rounded-full"
              style={{ background: 'linear-gradient(110deg, var(--accent), var(--accent-2))' }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            />
          )}
          <span className="relative flex items-center gap-2">
            <Icono className="h-4 w-4" />
            {texto}
          </span>
        </button>
      ))}
    </div>
  );
}
