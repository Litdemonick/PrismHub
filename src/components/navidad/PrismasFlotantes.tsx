import type { CSSProperties } from 'react';

/** Prismas de PrismHub que suben muy despacio por el fondo de toda la
 * página, girando y meciéndose, como faroles que se sueltan.
 *
 * Son pocos (nueve), tenues y detrás de todo el contenido: dan vida sin
 * competir con el texto. Las posiciones y tiempos son fijos — no al azar —
 * para que el dibujo sea el mismo en cada carga y en cada aparato. Con
 * "menos movimiento" pedido en el sistema, la animación se apaga sola (la
 * regla global de index.css) y quedan quietos y casi invisibles. */
const PRISMAS = [
  { x: 4, tam: 26, dur: 38, retraso: -4, alfa: 0.22, deriva: '40px' },
  { x: 15, tam: 16, dur: 46, retraso: -22, alfa: 0.16, deriva: '-30px' },
  { x: 27, tam: 34, dur: 52, retraso: -12, alfa: 0.14, deriva: '50px' },
  { x: 41, tam: 18, dur: 41, retraso: -31, alfa: 0.18, deriva: '-40px' },
  { x: 55, tam: 22, dur: 48, retraso: -7, alfa: 0.15, deriva: '30px' },
  { x: 66, tam: 14, dur: 36, retraso: -18, alfa: 0.2, deriva: '-25px' },
  { x: 77, tam: 30, dur: 55, retraso: -40, alfa: 0.13, deriva: '45px' },
  { x: 88, tam: 20, dur: 43, retraso: -26, alfa: 0.18, deriva: '-35px' },
  { x: 95, tam: 15, dur: 39, retraso: -14, alfa: 0.2, deriva: '20px' },
];

export default function PrismasFlotantes() {
  const base = import.meta.env.BASE_URL;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {PRISMAS.map((p) => (
        <img
          key={p.x}
          src={`${base}brand/mark.png`}
          alt=""
          className="prisma-sube absolute"
          style={
            {
              left: `${p.x}%`,
              bottom: '-60px',
              width: p.tam,
              animationDuration: `${p.dur}s`,
              animationDelay: `${p.retraso}s`,
              opacity: 0,
              '--alfa': p.alfa,
              '--deriva': p.deriva,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
