/** Qué clase de aparato abrió la web, para que lo que se mueve en el fondo
 * se adapte a él en vez de exigirle lo mismo a un celular que a una PC.
 *
 * "Táctil" es una pantalla que se maneja con el dedo (celular o tablet):
 * no hay mouse que siga al agua ni hover que mostrar. "Liviano" suma los
 * aparatos con pocos núcleos o poca memoria, aunque tengan mouse: ahí el
 * fondo baja la resolución y los cuadros para que la página no se trabe.
 * Se decide una vez al cargar: no cambia mientras se navega. */

const coincide = (q: string) => typeof window !== 'undefined' && window.matchMedia?.(q).matches === true;

export const esTactil = coincide('(pointer: coarse)') || coincide('(hover: none)');

const nav = typeof navigator !== 'undefined' ? (navigator as Navigator & { deviceMemory?: number }) : undefined;
const pocosNucleos = (nav?.hardwareConcurrency ?? 8) <= 4;
const pocaMemoria = (nav?.deviceMemory ?? 8) <= 4;

export const esLiviano = esTactil || pocosNucleos || pocaMemoria;
