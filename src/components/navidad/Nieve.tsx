import { useEffect, useRef } from 'react';
import { esLiviano } from '../../lib/aparato';

/** Nieve que cae sobre toda la página, en un canvas fijo que no se puede
 * tocar (pointer-events: none): nunca tapa un botón ni un enlace.
 *
 * ── Qué cuida ───────────────────────────────────────────────────────────
 *
 *  · La cantidad de copos sale del tamaño de la pantalla y tiene tope: un
 *    celular no carga lo mismo que un monitor 4K.
 *  · Con la pestaña escondida no dibuja nada (el navegador ya frena
 *    requestAnimationFrame, y además se corta el bucle).
 *  · Quien pidió menos movimiento en su sistema no la ve.
 *  · Se dibuja a 30 cuadros por segundo: la nieve no necesita más, y a 60
 *    gasta el doble de batería en un teléfono sin que se note la diferencia.
 */
type Copo = { x: number; y: number; r: number; vy: number; fase: number; amp: number; alfa: number };

export default function Nieve() {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = lienzo.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let copos: Copo[] = [];
    let ancho = 0;
    let alto = 0;
    let cuadro = 0;
    let ultimo = 0;

    const nuevo = (arriba: boolean): Copo => ({
      x: Math.random() * ancho,
      y: arriba ? -10 : Math.random() * alto,
      r: 0.8 + Math.random() * 2.4,
      vy: 0.35 + Math.random() * 0.9,
      fase: Math.random() * Math.PI * 2,
      amp: 0.3 + Math.random() * 0.8,
      alfa: 0.35 + Math.random() * 0.55,
    });

    const medir = () => {
      // En modo liviano, a resolución 1: los copos son puntos borrosos y la
      // pantalla de un celular multiplica por 3 o 4 los píxeles a pintar.
      const dpr = esLiviano ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      ancho = window.innerWidth;
      alto = Math.max(window.innerHeight, document.documentElement.clientHeight);
      canvas.width = ancho * dpr;
      canvas.height = alto * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cuantos = Math.min(esLiviano ? 60 : 140, Math.max(30, Math.round((ancho * alto) / 14000)));
      copos = Array.from({ length: cuantos }, () => nuevo(false));
    };

    const dibujar = (t: number) => {
      cuadro = requestAnimationFrame(dibujar);
      // Hasta 60 cuadros: a 30 la caída se veía a saltitos en el celular.
      if (t - ultimo < 15) return;
      const paso = Math.min((t - ultimo) / 16.7, 3);
      ultimo = t;
      ctx.clearRect(0, 0, ancho, alto);
      // En claro, blanco sobre blanco no se ve: el mismo celeste que usa la
      // nieve de la app en su modo claro.
      ctx.fillStyle = document.documentElement.dataset.theme === 'light' ? '#9fb3cc' : '#ffffff';
      for (const c of copos) {
        c.fase += 0.02 * paso;
        c.y += c.vy * paso;
        c.x += Math.sin(c.fase) * c.amp * 0.5 * paso;
        if (c.y > alto + 10) Object.assign(c, nuevo(true));
        ctx.globalAlpha = c.alfa;
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const alCambiarVisibilidad = () => {
      cancelAnimationFrame(cuadro);
      if (!document.hidden) {
        ultimo = 0;
        cuadro = requestAnimationFrame(dibujar);
      }
    };

    // En el celular la barra de direcciones aparece y se esconde al
    // deslizar, y eso es un "resize": rehacer la nieve con cada vaivén hacía
    // saltar todos los copos. Solo se rehace si cambia el ancho o la altura
    // crece de verdad (girar el teléfono, achicar la ventana).
    let anchoAntes = 0;
    const alRedimensionar = () => {
      if (window.innerWidth === anchoAntes && window.innerHeight <= alto) return;
      anchoAntes = window.innerWidth;
      medir();
    };

    alRedimensionar();
    cuadro = requestAnimationFrame(dibujar);
    window.addEventListener('resize', alRedimensionar);
    document.addEventListener('visibilitychange', alCambiarVisibilidad);
    return () => {
      cancelAnimationFrame(cuadro);
      window.removeEventListener('resize', alRedimensionar);
      document.removeEventListener('visibilitychange', alCambiarVisibilidad);
    };
  }, []);

  return (
    <canvas
      ref={lienzo}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-40 h-[100lvh] w-full"
    />
  );
}
