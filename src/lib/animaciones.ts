import { esLiviano } from './aparato';

/** La entrada suave de cada bloque al aparecer en pantalla (una sola vez).
 *
 * Se dispara un poco ANTES de que el bloque entre (margen positivo), así
 * al deslizar rápido ya está puesto y nada "llega tarde". En un aparato
 * liviano (celular, tablet) no hay entrada: el contenido está desde el
 * principio y el scroll no le pide trabajo extra a nadie.
 *
 * Solo opacidad, nunca transform: motion dejaría escrito un transform en
 * el elemento y anularía la inclinación y el levantado de .tarjeta-viva. */
export const fadeUp = esLiviano
  ? {
      initial: false as const,
      whileInView: { opacity: 1 },
      viewport: { once: true },
      transition: { duration: 0 },
    }
  : {
      initial: { opacity: 0 },
      whileInView: { opacity: 1 },
      viewport: { once: true, margin: '0px 0px 120px 0px' },
      transition: { duration: 0.5, ease: 'easeOut' as const },
    };
