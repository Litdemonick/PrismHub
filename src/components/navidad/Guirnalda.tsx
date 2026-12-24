/** La guirnalda de focos que cuelga bajo la barra de arriba.
 *
 * Un cable que ondula y focos con los colores del prisma (violeta, azul,
 * coral) más el dorado y el verde de la Navidad. Titilan en ondas — cada
 * uno con su propio retraso — y no en bloque, que se ve a cartel barato.
 * Es puro SVG: se estira al ancho que haya sin pixelarse. */
const COLORES = ['var(--accent-3)', 'var(--gold)', 'var(--pine)', 'var(--accent-2)', 'var(--accent)'];

export default function Guirnalda() {
  const focos = 28;
  const ancho = 1000;
  const alto = 34;
  // El cable: una curva que sube y baja entre puntos de amarre.
  const tramos = 7;
  let camino = `M0 4`;
  for (let i = 0; i < tramos; i++) {
    const x0 = (ancho / tramos) * i;
    const x1 = (ancho / tramos) * (i + 1);
    camino += ` Q${(x0 + x1) / 2} 26 ${x1} 4`;
  }
  // Dónde cae cada foco sobre esa curva (misma parábola de cada tramo).
  const yEn = (x: number) => {
    const tramo = ancho / tramos;
    const t = (x % tramo) / tramo;
    return 4 + 2 * t * (1 - t) * 22;
  };

  return (
    <div aria-hidden="true" className="pointer-events-none relative z-10 -mt-2 h-[34px] w-full overflow-hidden">
      <svg viewBox={`0 0 ${ancho} ${alto}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d={camino} fill="none" stroke="color-mix(in srgb, var(--text) 30%, transparent)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
      {Array.from({ length: focos }, (_, i) => {
        const x = ((i + 0.5) / focos) * ancho;
        const color = COLORES[i % COLORES.length];
        return (
          <span
            key={i}
            className="foco absolute block h-[11px] w-[7px] rounded-b-full rounded-t-[3px]"
            style={{
              left: `${(x / ancho) * 100}%`,
              top: `${((yEn(x) + 1) / alto) * 100}%`,
              background: color,
              color,
              animationDelay: `${(i % 7) * 0.33}s`,
              transform: 'translateX(-50%)',
            }}
          />
        );
      })}
    </div>
  );
}
