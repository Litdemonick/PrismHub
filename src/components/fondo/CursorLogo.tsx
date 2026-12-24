import { useEffect, useRef } from 'react';
import { esTactil } from '../../lib/aparato';

/** El puntero de la web es el logo de PrismHub, pasando por los colores
 * del arco iris.
 *
 *   · Sigue al mouse en el mismo cuadro, sin suavizado: no se atrasa.
 *   · Sobre algo que se puede tocar (enlace, botón) se agranda, se inclina
 *     como señalando y brilla más; al hacer clic se achica un instante.
 *   · En un campo de texto se esconde y vuelve el cursor de escribir.
 *
 * El cursor del sistema se esconde recién cuando este ya está andando (la
 * clase en <html>): si algo falla, queda el normal y nunca se pierde el
 * puntero. Sin mouse (pantalla táctil) no existe. Se mueve con transform en
 * un solo elemento chico: no repinta la página. */
const ANCHO = 26;
// La punta del prisma es el punto que hace clic: centro, 12 % desde arriba.
const PUNTA_X = ANCHO / 2;
const PUNTA_Y = ANCHO * (475 / 512) * 0.12;

export default function CursorLogo() {
  const caja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = caja.current;
    if (!el || esTactil) return;
    const raiz = document.documentElement;
    raiz.classList.add('cursor-propio');

    const alMover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      el.style.transform = `translate3d(${e.clientX - PUNTA_X}px, ${e.clientY - PUNTA_Y}px, 0)`;
      const objetivo = e.target instanceof Element ? e.target : null;
      const escribe = Boolean(objetivo?.closest('input, textarea, [contenteditable="true"]'));
      const tocable = !escribe && Boolean(objetivo?.closest('a, button, [role="button"], summary, label, select'));
      el.dataset.estado = escribe ? 'texto' : tocable ? 'boton' : 'normal';
    };
    const alApretar = () => el.classList.add('cursor-logo-aprieta');
    const alSoltar = () => el.classList.remove('cursor-logo-aprieta');
    const alSalir = () => {
      el.dataset.estado = 'fuera';
    };

    window.addEventListener('pointermove', alMover, { passive: true });
    window.addEventListener('pointerdown', alApretar, { passive: true });
    window.addEventListener('pointerup', alSoltar, { passive: true });
    raiz.addEventListener('mouseleave', alSalir);
    return () => {
      raiz.classList.remove('cursor-propio');
      window.removeEventListener('pointermove', alMover);
      window.removeEventListener('pointerdown', alApretar);
      window.removeEventListener('pointerup', alSoltar);
      raiz.removeEventListener('mouseleave', alSalir);
    };
  }, []);

  if (esTactil) return null;
  return (
    <div ref={caja} aria-hidden="true" className="cursor-logo" data-estado="fuera">
      <img src={`${import.meta.env.BASE_URL}brand/mark.png`} alt="" draggable={false} style={{ width: ANCHO }} />
    </div>
  );
}
