/** "Táctil" es una pantalla que se maneja con el dedo (celular o tablet): no
 * hay puntero que dibujar ni hover que mostrar. Se decide una vez al cargar. */

const coincide = (q: string) => typeof window !== 'undefined' && window.matchMedia?.(q).matches === true;

export const esTactil = coincide('(pointer: coarse)') || coincide('(hover: none)');
