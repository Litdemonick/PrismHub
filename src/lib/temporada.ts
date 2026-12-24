/** Si es temporada navideña: diciembre entero y enero hasta el día de Reyes.
 *
 * Es la misma ventana que usa la nieve de la app, así la web y la app se
 * visten y se desvisten juntas, sin que nadie tenga que acordarse de sacar
 * los adornos en enero. */
export function esNavidad(fecha = new Date()): boolean {
  const mes = fecha.getMonth();
  return mes === 11 || (mes === 0 && fecha.getDate() <= 6);
}
