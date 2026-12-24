import { useEffect, useRef, type CSSProperties } from 'react';
import { esLiviano, esTactil } from '../../lib/aparato';

/** Logos de PrismHub flotando en el agua del fondo, en toda la página.
 *
 * Cada uno se mece (sube, baja y se inclina un poco) con una onda que se
 * abre debajo, como algo que flota. Cuando el mouse se acerca, se corren
 * hacia el otro lado y vuelven despacio — el agua los empuja.
 *
 * Las posiciones son fijas y no al azar: el dibujo es el mismo en cada
 * carga. Van detrás del contenido y tenues, para no competir con el texto.
 * Con "menos movimiento" quedan quietos (la regla global de index.css) y
 * no se escucha el mouse. */
const LOGOS = [
  { x: 6, y: 20, tam: 70, dur: 7, retraso: 0, alfa: 0.75 },
  { x: 89, y: 14, tam: 52, dur: 8.5, retraso: -2, alfa: 0.65 },
  { x: 16, y: 70, tam: 44, dur: 6.5, retraso: -4, alfa: 0.6 },
  { x: 82, y: 64, tam: 78, dur: 9, retraso: -1, alfa: 0.7 },
  { x: 47, y: 90, tam: 40, dur: 7.5, retraso: -3, alfa: 0.55 },
  { x: 62, y: 40, tam: 34, dur: 6, retraso: -5, alfa: 0.45 },
];

/** En modo liviano flotan tres, los más grandes, con una sola onda cada uno. */
const VISIBLES = esLiviano ? LOGOS.filter((l) => l.tam >= 52) : LOGOS;

const ALCANCE = 220; // px: desde qué distancia el mouse los empuja
const EMPUJE = 70; // px: cuánto se corren como máximo

export default function LogosEnElAgua() {
  const base = import.meta.env.BASE_URL;
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Sin mouse (pantalla táctil) no hay nada de qué apartarse.
    if (esTactil || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let pendiente = 0;
    let ultimo: PointerEvent | null = null;

    const empujar = () => {
      pendiente = 0;
      const e = ultimo;
      if (!e) return;
      VISIBLES.forEach((l, i) => {
        const el = refs.current[i];
        if (!el) return;
        const cx = (l.x / 100) * window.innerWidth;
        const cy = (l.y / 100) * window.innerHeight;
        const dx = cx - e.clientX;
        const dy = cy - e.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist > ALCANCE || dist === 0) {
          el.style.transform = 'translate3d(0,0,0)';
          return;
        }
        const f = (1 - dist / ALCANCE) * EMPUJE;
        el.style.transform = `translate3d(${(dx / dist) * f}px, ${(dy / dist) * f}px, 0)`;
      });
    };

    const alMover = (e: PointerEvent) => {
      ultimo = e;
      if (!pendiente) pendiente = requestAnimationFrame(empujar);
    };
    window.addEventListener('pointermove', alMover, { passive: true });
    return () => {
      window.removeEventListener('pointermove', alMover);
      cancelAnimationFrame(pendiente);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {VISIBLES.map((l, i) => (
        <div
          key={`${l.x}-${l.y}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className="absolute transition-transform duration-[1400ms] ease-out"
          style={{
            left: `${l.x}%`,
            top: `${l.y}%`,
            // En un celular se achican hasta la mitad, para no tapar nada.
            width: `clamp(${l.tam * 0.55}px, ${l.tam / 12}vw, ${l.tam}px)`,
            aspectRatio: '1',
          }}
        >
          <span className="onda-de-boya" style={{ animationDuration: `${l.dur * 0.6}s`, animationDelay: `${l.retraso}s` }} />
          {!esLiviano && (
            <span
              className="onda-de-boya"
              style={{ animationDuration: `${l.dur * 0.6}s`, animationDelay: `${l.retraso + l.dur * 0.3}s` }}
            />
          )}
          <img
            src={`${base}brand/mark.png`}
            alt=""
            className="boya relative h-full w-full object-contain"
            style={
              {
                opacity: l.alfa,
                animationDuration: `${l.dur}s`,
                animationDelay: `${l.retraso}s`,
              } as CSSProperties
            }
          />
        </div>
      ))}
    </div>
  );
}
