import { useEffect, useRef } from 'react';
import { esTactil } from '../../lib/aparato';

/** El puntero de la web: el cursor es el logo de PrismHub (una imagen que
 * dibuja el propio sistema, así no tiene ningún retraso — ver index.css),
 * y alrededor flota un aro neón que lo sigue con un poco de inercia y va
 * pasando por los colores del arco iris.
 *
 * Sobre algo que se puede tocar (enlace, botón) el aro se agranda y se
 * enciende. Solo con mouse: en una pantalla táctil no hay puntero, y con
 * "menos movimiento" pedido en el sistema queda solo el cursor del logo.
 * Se mueve con transform en un solo elemento: no repinta la página. */
export default function CursorNeon() {
  const aro = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = aro.current;
    if (!el || esTactil || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let x = -100;
    let y = -100;
    let ax = -100;
    let ay = -100;
    let raf = 0;
    let quieto = true;

    const paso = () => {
      // Se acerca un 25 % por cuadro: lo sigue de cerca, con algo de estela.
      ax += (x - ax) * 0.25;
      ay += (y - ay) * 0.25;
      el.style.transform = `translate3d(${ax}px, ${ay}px, 0)`;
      if (Math.abs(x - ax) < 0.1 && Math.abs(y - ay) < 0.1) {
        quieto = true; // nada que mover: el bucle se apaga hasta el próximo movimiento
        return;
      }
      raf = requestAnimationFrame(paso);
    };

    const alMover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      el.style.opacity = '1';
      const tocable = e.target instanceof Element && e.target.closest('a, button, [role="button"], input, label, summary');
      el.classList.toggle('cursor-neon-activo', Boolean(tocable));
      if (quieto) {
        quieto = false;
        raf = requestAnimationFrame(paso);
      }
    };
    const alSalir = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', alMover, { passive: true });
    document.documentElement.addEventListener('mouseleave', alSalir);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', alMover);
      document.documentElement.removeEventListener('mouseleave', alSalir);
    };
  }, []);

  if (esTactil) return null;
  return (
    <div ref={aro} aria-hidden="true" className="cursor-neon" style={{ opacity: 0 }}>
      <span />
    </div>
  );
}
