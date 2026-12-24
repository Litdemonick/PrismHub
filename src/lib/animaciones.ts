/** La entrada suave de cada bloque al aparecer en pantalla (una sola vez).
 *
 * Se dispara ANTES de que el bloque entre (margen positivo de 200 px): al
 * deslizar rápido, en PC o en el celular, ya está puesto y nada "llega
 * tarde".
 *
 * Solo opacidad, nunca transform: motion dejaría escrito un transform en
 * el elemento y anularía la inclinación y el levantado de .tarjeta-viva.
 * La opacidad la resuelve la placa de video sin volver a pintar nada. */
export const fadeUp = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: '0px 0px 200px 0px' },
  transition: { duration: 0.5, ease: 'easeOut' as const },
};
