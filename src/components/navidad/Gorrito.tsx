import { useId, type CSSProperties } from 'react';

/** El gorro navideño, apoyado sobre la punta del prisma.
 *
 * Se ANCLA a la punta en vez de ubicarse a ojo: `punta` es a qué altura
 * (en % del contenedor) está la punta del triángulo en esa imagen, y el
 * gorro se centra ahí con la banda de piel apoyada encima, inclinado desde
 * la banda. Así queda igual en el ícono chico de la barra y en el logo
 * grande del héroe, sin cortarse ni correrse.
 *
 * Las puntas medidas en las imágenes: prismhub.png (ícono cuadrado) al 24 %,
 * mark.png (el prisma suelto) al 12 % de su propio alto. */
export default function Gorrito({
  punta,
  ancho,
  inclinacion = -12,
}: {
  punta: string;
  ancho: string;
  inclinacion?: number;
}) {
  // Ids propios por gorro: hay dos en la página (barra y héroe) y los ids de
  // un SVG tienen que ser únicos en todo el documento.
  const id = useId().replace(/:/g, '');
  const tela = `${id}-tela`;
  const piel = `${id}-piel`;
  const estilo: CSSProperties = {
    position: 'absolute',
    left: '50%',
    top: punta,
    width: ancho,
    // La banda (abajo del dibujo) queda sobre la punta: se sube el 82 % de
    // su alto y se corre apenas a la izquierda porque la tela cae a la derecha.
    transform: `translate(-44%, -82%) rotate(${inclinacion}deg)`,
    transformOrigin: '44% 85%',
    pointerEvents: 'none',
    filter: 'drop-shadow(0 3px 4px rgba(0,0,0,0.35))',
  };
  return (
    <svg viewBox="0 0 100 82" aria-hidden="true" style={estilo}>
      <defs>
        <linearGradient id={tela} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff5a5f" />
          <stop offset="1" stopColor="#c81e35" />
        </linearGradient>
        <radialGradient id={piel} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dfe6f2" />
        </radialGradient>
      </defs>
      {/* La tela: sube desde la banda y la punta cae hacia la derecha. */}
      <path
        d="M16 62 C20 34 40 10 66 10 C80 10 90 20 92 36 C86 30 78 28 72 31 C76 42 80 52 84 62 Z"
        fill={`url(#${tela})`}
      />
      {/* Un pliegue más oscuro, para que tenga volumen. */}
      <path d="M58 14 C66 24 72 40 74 60 L84 62 C80 50 76 40 72 31 C70 24 64 17 58 14 Z" fill="#a3162b" opacity="0.55" />
      {/* La banda de piel, apoyada sobre la punta del prisma. */}
      <rect x="8" y="56" width="84" height="18" rx="9" fill={`url(#${piel})`} />
      <path d="M14 66 Q50 72 86 66" stroke="#c9d3e3" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.8" />
      {/* El pompón, colgando de la punta. */}
      <circle cx="91" cy="40" r="9" fill={`url(#${piel})`} />
    </svg>
  );
}
