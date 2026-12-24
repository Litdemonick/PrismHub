/** Tocar el destino en el que ya estás (Inicio estando en Inicio, por
 * ejemplo) te lleva arriba de todo, como en cualquier app: el enlace no
 * cambia de página, así que sin esto no pasaba nada. Con "menos
 * movimiento" pedido en el sistema, el salto es directo. */
export function subirSiYaEstas(actual: string, destino: string) {
  if (actual !== destino) return;
  const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: suave ? 'smooth' : 'auto' });
}
