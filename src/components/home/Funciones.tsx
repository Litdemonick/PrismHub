import { motion } from 'motion/react';
import {
  Puzzle,
  Cpu,
  Server,
  Download,
  Users,
  ShieldCheck,
  Search,
  History,
  RefreshCw,
  type LucideIcon,
} from 'lucide-react';
import { useLang, type DictKey } from '../../lib/i18n';
import { TituloDeSeccion } from './comun';
import { fadeUp } from '../../lib/animaciones';

/** Lo que trae la app, en nueve tarjetas parejas (tres filas de tres, sin
 * huecos). Cada una describe algo que ya está en la app — nada de planes. */
const FUNCIONES: { n: number; Icono: LucideIcon }[] = [
  { n: 1, Icono: Puzzle },
  { n: 2, Icono: Cpu },
  { n: 3, Icono: Server },
  { n: 4, Icono: Download },
  { n: 7, Icono: Search },
  { n: 8, Icono: History },
  { n: 5, Icono: Users },
  { n: 9, Icono: RefreshCw },
  { n: 6, Icono: ShieldCheck },
];

export default function Funciones() {
  const { t } = useLang();
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" style={{ background: 'color-mix(in srgb, var(--bg-soft) 70%, transparent)' }}>
      <div className="mx-auto max-w-6xl">
        <motion.div {...fadeUp}>
          <TituloDeSeccion etiqueta={t('features.eyebrow')} titulo={t('features.title')} />
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FUNCIONES.map(({ n, Icono }, i) => (
            <motion.div
              key={n}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: (i % 3) * 0.07 }}
              className="surface tarjeta-viva group rounded-3xl p-6"
            >
              <span
                className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                style={{
                  background: 'linear-gradient(135deg, color-mix(in srgb, var(--accent) 22%, transparent), color-mix(in srgb, var(--accent-2) 18%, transparent))',
                  color: 'var(--accent)',
                }}
              >
                <Icono className="h-5 w-5" />
              </span>
              <h3 className="mb-2 font-[family-name:var(--font-display)] text-base font-semibold">
                {t(`features.f${n}.title` as DictKey)}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {t(`features.f${n}.desc` as DictKey)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
