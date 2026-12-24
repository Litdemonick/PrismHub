import { motion } from 'motion/react';
import { Sparkles, Clapperboard, BookOpen, BookImage, Radio, type LucideIcon } from 'lucide-react';
import { useLang, type DictKey } from '../../lib/i18n';
import { useCatalogoPorZona, type ZonaDelCatalogo } from '../../lib/githubRelease';
import { TituloDeSeccion } from './comun';
import { fadeUp } from '../../lib/animaciones';

// `foto`: la captura real de esa zona en la app (la misma de la galería).
// En vivo no tiene, así que su tarjeta queda solo con el brillo.
const ZONAS: { clave: ZonaDelCatalogo; Icono: LucideIcon; color: string; foto?: string }[] = [
  { clave: 'anime', Icono: Sparkles, color: 'var(--accent)', foto: 'anime.webp' },
  { clave: 'peliculas', Icono: Clapperboard, color: 'var(--accent-3)', foto: 'peliculas.webp' },
  { clave: 'mangas', Icono: BookOpen, color: 'var(--accent-2)', foto: 'mangas.webp' },
  { clave: 'comics', Icono: BookImage, color: 'var(--gold)', foto: 'comics.webp' },
  { clave: 'envivo', Icono: Radio, color: 'var(--pine)' },
];

const base = import.meta.env.BASE_URL;

/** Las zonas de la app, cada una con las fuentes que de verdad tiene hoy.
 *
 * Los nombres y la cuenta salen del índice de prism+ en cada carga: si se
 * suma o se va una extensión, esta sección cambia sola. Lo marcado +18 no
 * se lista acá. */
export default function Zonas() {
  const { t } = useLang();
  const catalogo = useCatalogoPorZona();

  return (
    <section className="px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div {...fadeUp}>
          <TituloDeSeccion etiqueta={t('zones.eyebrow')} titulo={t('zones.title')} bajada={t('zones.desc')} />
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {ZONAS.map(({ clave, Icono, color, foto }, i) => {
            const fuentes = catalogo?.[clave];
            const cuenta =
              fuentes == null
                ? t('zones.loading')
                : fuentes.length === 1
                  ? t('zones.one')
                  : t('zones.many').replace('{n}', String(fuentes.length));
            // Tres arriba y dos abajo, más anchas: en 6 columnas, las tres
            // primeras ocupan 2 cada una y las dos últimas 3.
            const ancho = i < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <motion.article
                key={clave}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.07 }}
                className={`surface tarjeta-viva group relative overflow-hidden rounded-3xl ${ancho}`}
              >
                {foto && (
                  // Un recorte de la grilla real de esa zona: se corre a la
                  // derecha para saltear la barra lateral de la app, y se
                  // funde con la tarjeta hacia abajo.
                  <div className="relative h-36 overflow-hidden sm:h-40">
                    <img
                      src={`${base}screenshots/windows/${foto}`}
                      alt=""
                      loading="lazy"
                      className="absolute left-[-42%] top-[-14%] w-[180%] max-w-none transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: 'linear-gradient(180deg, transparent 20%, var(--surface) 96%)' }}
                    />
                  </div>
                )}
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl"
                  style={{ background: `color-mix(in srgb, ${color} 30%, transparent)` }}
                />
                <div className={`relative p-6 ${foto ? '-mt-10' : ''}`}>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-2xl"
                      style={{ background: `color-mix(in srgb, ${color} 16%, transparent)`, color }}
                    >
                      <Icono className="h-6 w-6" />
                    </span>
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-bold"
                      style={{ background: 'var(--surface-2)', color: 'var(--text-muted)' }}
                    >
                      {cuenta}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold">
                    {t(`zones.${clave}` as DictKey)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {t(`zones.${clave}.desc` as DictKey)}
                  </p>
                  {fuentes && fuentes.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {fuentes.map((nombre) => (
                        <li
                          key={nombre}
                          className="rounded-full border px-2.5 py-1 text-[11px] font-semibold"
                          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                        >
                          {nombre}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
