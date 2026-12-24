import { useEffect } from 'react';
import { esTactil } from './aparato';

/** El brillo de las tarjetas (.surface) sigue al mouse, y las vivas se
 * inclinan hacia él: un solo escucha
 * para toda la página, que escribe --mx/--my solo en la tarjeta que está
 * debajo, una vez por cuadro como mucho. Sin mouse (pantalla táctil) no
 * hace nada: el brillo queda arriba, quieto. */
export function useBrilloQueSigue() {
  useEffect(() => {
    if (esTactil) return;
    let pendiente = 0;
    let ultimo: PointerEvent | null = null;

    const pintar = () => {
      pendiente = 0;
      const e = ultimo;
      const objetivo = e?.target;
      if (!e || !(objetivo instanceof Element)) return;
      const tarjeta = objetivo.closest<HTMLElement>('.surface');
      if (!tarjeta) return;
      const r = tarjeta.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      tarjeta.style.setProperty('--mx', `${x}px`);
      tarjeta.style.setProperty('--my', `${y}px`);
      // La inclinación 3D de .tarjeta-viva: hasta 5° hacia donde está el mouse.
      tarjeta.style.setProperty('--ry', `${((x / r.width) - 0.5) * 10}deg`);
      tarjeta.style.setProperty('--rx', `${(0.5 - y / r.height) * 8}deg`);
    };

    const alMover = (e: PointerEvent) => {
      ultimo = e;
      if (!pendiente) pendiente = requestAnimationFrame(pintar);
    };
    window.addEventListener('pointermove', alMover, { passive: true });
    return () => {
      window.removeEventListener('pointermove', alMover);
      cancelAnimationFrame(pendiente);
    };
  }, []);
}
