import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Maximize2, X, Minus, Square } from 'lucide-react';
import { useLang } from '../../lib/i18n';
import { capturasPor, type Captura, type Plataforma } from '../../lib/capturas';
import SelectorDePlataforma from './SelectorDePlataforma';
import { TituloDeSeccion } from './comun';
import { fadeUp } from '../../lib/animaciones';

const CADA = 6000;

/** La galería de la app, en Windows y en televisores: la captura de la zona
 * elegida, pestañas para cambiar de zona, y que avanza sola hasta que la
 * persona toca algo (ahí se queda donde eligió). Un clic la abre en grande. */
export default function Galeria() {
  const { t, lang } = useLang();
  const base = import.meta.env.BASE_URL;
  const [actual, setActual] = useState(0);
  const [solo, setSolo] = useState(true);
  const [grande, setGrande] = useState<Captura | null>(null);
  const [plataforma, setPlataforma] = useState<Plataforma>('windows');
  const capturas = capturasPor[plataforma];
  const carpeta = `${base}screenshots/${plataforma}/`;

  useEffect(() => {
    if (!solo || capturas.length < 2) return;
    const id = setInterval(() => setActual((i) => (i + 1) % capturas.length), CADA);
    return () => clearInterval(id);
  }, [solo, capturas.length]);

  // Con la vista grande abierta: Escape cierra y la página de atrás no se mueve.
  useEffect(() => {
    if (!grande) return;
    const alTeclear = (e: KeyboardEvent) => e.key === 'Escape' && setGrande(null);
    window.addEventListener('keydown', alTeclear);
    const previo = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', alTeclear);
      document.body.style.overflow = previo;
    };
  }, [grande]);

  if (capturas.length === 0) return null;
  const captura = capturas[actual];
  const nombre = (c: Captura) => (lang === 'en' ? c.en : c.es);

  return (
    <section className="px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div {...fadeUp}>
          <TituloDeSeccion etiqueta={t('showcase.eyebrow')} titulo={t('showcase.title')} bajada={t('showcase.desc')} centrado />
        </motion.div>

        <SelectorDePlataforma
          id="galeria"
          valor={plataforma}
          alCambiar={(p) => {
            setPlataforma(p);
            setActual(0);
          }}
        />

        <motion.div {...fadeUp} className="scrollbar-thin -mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {capturas.map((c, i) => {
            const elegida = i === actual;
            return (
              <button
                key={c.clave}
                type="button"
                onClick={() => {
                  setActual(i);
                  setSolo(false);
                }}
                className="relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors"
                style={{ color: elegida ? '#fff' : 'var(--text-muted)' }}
              >
                {elegida && (
                  <motion.span
                    layoutId="pestana-galeria"
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'linear-gradient(110deg, var(--accent), var(--accent-2))' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{nombre(c)}</span>
              </button>
            );
          })}
        </motion.div>

        <motion.div
          {...fadeUp}
          className="device-frame relative overflow-hidden rounded-2xl"
          onMouseEnter={() => setSolo(false)}
        >
          {/* La barra de una ventana de Windows, para que se lea como app. En
              el televisor la app ocupa toda la pantalla: no lleva barra. */}
          {plataforma === 'windows' && (
          <div className="flex items-center justify-between border-b px-4 py-2.5" style={{ borderColor: 'var(--border)' }}>
            <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
              <img src={`${base}brand/prismhub.png`} alt="" className="h-4 w-4 rounded" />
              PrismHub · {nombre(captura)}
            </div>
            <div className="flex items-center gap-4" style={{ color: 'var(--text-faint)' }} aria-hidden="true">
              <Minus className="h-3.5 w-3.5" />
              <Square className="h-3 w-3" />
              <X className="h-3.5 w-3.5" />
            </div>
          </div>
          )}
          <button
            type="button"
            onClick={() => setGrande(captura)}
            className="group relative block w-full cursor-zoom-in"
            aria-label={t('showcase.zoom')}
          >
            <div
              className="relative w-full overflow-hidden transition-[aspect-ratio] duration-500"
              style={{ background: 'var(--bg)', aspectRatio: `${captura.ancho} / ${captura.alto}` }}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={`${plataforma}-${captura.clave}`}
                  src={`${carpeta}${captura.archivo}`}
                  srcSet={`${carpeta}chico/${captura.archivo} 960w, ${carpeta}${captura.archivo} ${captura.ancho}w`}
                  sizes="(max-width: 1100px) 100vw, 1100px"
                  decoding="async"
                  alt={nombre(captura)}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="absolute inset-0 h-full w-full object-contain"
                />
              </AnimatePresence>
            </div>
            <span
              className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100"
              style={{ background: 'rgba(0,0,0,0.55)' }}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              {t('showcase.zoom')}
            </span>
          </button>
          {/* La barrita de avance automático, mientras dure. */}
          {solo && (
            <motion.div
              key={`avance-${plataforma}-${actual}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: CADA / 1000, ease: 'linear' }}
              className="absolute bottom-0 left-0 h-[3px] w-full origin-left"
              style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2), var(--accent-3))' }}
            />
          )}
        </motion.div>
      </div>

      <AnimatePresence>
        {grande && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={nombre(grande)}
            onClick={() => setGrande(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <button
              type="button"
              onClick={() => setGrande(null)}
              aria-label="Cerrar"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
              src={`${carpeta}${grande.archivo}`}
              alt={nombre(grande)}
              className="max-h-[88vh] max-w-[94vw] rounded-2xl border border-white/10 object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
