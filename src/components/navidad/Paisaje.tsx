import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

/** El paisaje navideño al pie del héroe: colinas nevadas en tres capas que
 * se mueven a distinta velocidad al bajar (profundidad), pinos, cabañas con
 * las ventanas encendidas y prismas de PrismHub brillando sobre las colinas
 * como faroles.
 *
 * La capa de adelante se funde con el fondo de la página hacia abajo, así
 * el paisaje no termina en un corte seco contra la sección siguiente. */
const base = import.meta.env.BASE_URL;

function Pino({ x, y, alto, color }: { x: number; y: number; alto: number; color: string }) {
  const a = alto;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 ${-a} L${a * 0.32} ${-a * 0.55} L${a * 0.18} ${-a * 0.55} L${a * 0.42} ${-a * 0.18} L${-a * 0.42} ${-a * 0.18} L${-a * 0.18} ${-a * 0.55} L${-a * 0.32} ${-a * 0.55} Z`} fill={color} />
      {/* Nieve en las puntas de las ramas. */}
      <path d={`M0 ${-a} L${a * 0.12} ${-a * 0.85} L${-a * 0.12} ${-a * 0.85} Z`} fill="#f3f1ff" opacity="0.85" />
      <rect x={-a * 0.05} y={-a * 0.18} width={a * 0.1} height={a * 0.18} fill={color} />
    </g>
  );
}

function Cabana({ x, y, escala = 1 }: { x: number; y: number; escala?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <rect x="-22" y="-26" width="44" height="26" fill="var(--cabana)" />
      <path d="M-28 -24 L0 -46 L28 -24 Z" fill="var(--techo)" />
      <path d="M-30 -23 L0 -48 L30 -23 L26 -21 L0 -42 L-26 -21 Z" fill="#f1eeff" />
      {/* Ventanas encendidas, con el brillo cálido del dorado del sitio. */}
      <rect x="-14" y="-19" width="9" height="9" rx="1.5" fill="var(--gold)" className="ventana" />
      <rect x="5" y="-19" width="9" height="9" rx="1.5" fill="var(--gold)" className="ventana" style={{ animationDelay: '1.3s' }} />
      <rect x="10" y="-52" width="6" height="12" fill="var(--cabana)" />
    </g>
  );
}

export default function Paisaje() {
  const caja = useRef<HTMLDivElement>(null);
  const quieto = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: caja, offset: ['start end', 'end start'] });
  // Tres velocidades: lo de atrás se mueve menos que lo de adelante.
  const atras = useTransform(scrollYProgress, [0, 1], quieto ? [0, 0] : [-10, 30]);
  const medio = useTransform(scrollYProgress, [0, 1], quieto ? [0, 0] : [-18, 50]);
  const adelante = useTransform(scrollYProgress, [0, 1], quieto ? [0, 0] : [-28, 70]);

  return (
    <div
      ref={caja}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[180px] overflow-hidden sm:h-[240px] lg:h-[300px]"
    >
      {/* Luna con su halo, del lado contrario al logo. */}
      <div
        className="absolute left-[6%] top-[4%] h-12 w-12 rounded-full sm:h-16 sm:w-16"
        style={{
          background: 'radial-gradient(circle at 38% 36%, #ffffff 0%, #fff6d8 45%, #f1dfa2 100%)',
          boxShadow: '0 0 30px 8px rgba(255, 240, 200, 0.35), 0 0 90px 30px rgba(164, 108, 255, 0.18)',
        }}
      />

      <motion.svg style={{ y: atras }} viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <path d="M0 170 C180 120 320 150 480 130 C660 108 760 160 940 140 C1120 120 1260 150 1440 125 L1440 300 L0 300 Z" fill="var(--cerro-atras)" />
        {[90, 160, 380, 560, 610, 830, 1010, 1180, 1330].map((x, i) => (
          <Pino key={x} x={x} y={150 - (i % 3) * 6} alto={34 + (i % 4) * 6} color="var(--pino-atras)" />
        ))}
      </motion.svg>

      <motion.svg style={{ y: medio }} viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <path d="M0 215 C220 170 380 205 560 190 C760 172 900 215 1100 196 C1260 182 1360 200 1440 190 L1440 300 L0 300 Z" fill="var(--cerro-medio)" />
        <Cabana x={300} y={204} escala={1.05} />
        <Cabana x={1150} y={196} escala={0.9} />
        {[60, 210, 470, 690, 760, 980, 1290, 1400].map((x, i) => (
          <Pino key={x} x={x} y={205 - (i % 2) * 8} alto={52 + (i % 3) * 8} color="var(--pino-medio)" />
        ))}
      </motion.svg>

      {/* Prismas de PrismHub sobre las colinas, brillando como faroles. */}
      <motion.div style={{ y: medio }} className="absolute inset-0">
        {[
          { left: '38%', bottom: '38%', tam: 34, retraso: '0s' },
          { left: '67%', bottom: '44%', tam: 26, retraso: '1.6s' },
          { left: '88%', bottom: '34%', tam: 22, retraso: '0.8s' },
          { left: '13%', bottom: '40%', tam: 24, retraso: '2.2s' },
        ].map((f) => (
          <div key={f.left} className="farol absolute" style={{ left: f.left, bottom: f.bottom, width: f.tam, animationDelay: f.retraso }}>
            <img src={`${base}brand/mark.png`} alt="" className="w-full drop-shadow-[0_0_10px_rgba(164,108,255,0.9)]" />
          </div>
        ))}
      </motion.div>

      <motion.svg style={{ y: adelante }} viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="nieve-adelante" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d9d3f7" stopOpacity="0.95" />
            <stop offset="0.45" stopColor="#8f86c4" stopOpacity="0.55" />
            <stop offset="1" stopColor="var(--bg)" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path d="M0 252 C200 228 400 258 640 240 C880 222 1060 258 1260 240 C1360 231 1410 236 1440 234 L1440 300 L0 300 Z" fill="url(#nieve-adelante)" />
      </motion.svg>
    </div>
  );
}
