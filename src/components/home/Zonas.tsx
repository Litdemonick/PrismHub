import { motion } from 'motion/react';
import { Sparkles, Clapperboard, BookOpen, BookImage, Radio, type LucideIcon } from 'lucide-react';
import { useLang, type DictKey } from '../../lib/i18n';
import { useCatalogoPorZona, type ZonaDelCatalogo } from '../../lib/githubRelease';
import { TituloDeSeccion } from './comun';
import { fadeUp } from '../../lib/animaciones';

// `foto`: la captura real de esa zona en la app (la misma de la galería).
// La de En vivo es la de televisor (`tv`), que no lleva barra lateral.
const MASCARA = 'linear-gradient(180deg, #000 35%, transparent 100%)';

const ZONAS: { clave: ZonaDelCatalogo; Icono: LucideIcon; color: string; foto?: string; tv?: boolean }[] = [
  { clave: 'anime', Icono: Sparkles, color: 'var(--accent)', foto: 'anime.webp' },
  { clave: 'peliculas', Icono: Clapperboard, color: 'var(--accent-3)', foto: 'peliculas.webp' },
  { clave: 'mangas', Icono: BookOpen, color: 'var(--accent-2)', foto: 'mangas.webp' },
  { clave: 'comics', Icono: BookImage, color: 'var(--gold)', foto: 'comics.webp' },
  { clave: 'envivo', Icono: Radio, color: 'var(--pine)', foto: 'envivo.webp', tv: true },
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
          {ZONAS.map(({ clave, Icono, color, foto, tv }, i) => {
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
                  // desvanece hacia abajo con una máscara — sin pintar un
                  // color encima, así no queda ninguna franja ni sombra que
                  // no coincida con el vidrio de la tarjeta. El celular baja
                  // la versión de 960 px.
                  <div
                    className="relative h-36 overflow-hidden sm:h-40"
                    style={{ maskImage: MASCARA, WebkitMaskImage: MASCARA }}
                  >
                    <img
                      src={`${base}screenshots/${tv ? 'tv' : 'windows'}/${foto}`}
                      srcSet={`${base}screenshots/${tv ? 'tv' : 'windows'}/chico/${foto} 960w, ${base}screenshots/${tv ? 'tv' : 'windows'}/${foto} ${tv ? 1264 : 1920}w`}
                      sizes="(max-width: 768px) 180vw, 1100px"
                      alt=""
                      decoding="async"
                      className={`absolute max-w-none transition-transform duration-700 group-hover:scale-105 ${tv ? 'left-0 top-[-34%] w-full' : 'left-[-42%] top-[-14%] w-[180%]'}`}
                    />
                  </div>
                )}
                <div className={`relative p-6 ${foto ? '-mt-10' : ''}`}>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span
                      className="icono-vivo flex h-12 w-12 items-center justify-center rounded-2xl"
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
