import { useBrilloQueSigue } from '../../lib/brilloQueSigue';
import { esNavidad } from '../../lib/temporada';
import FondoDeAgua from './FondoDeAgua';
import LogosEnElAgua from './LogosEnElAgua';
import CursorLogo from './CursorLogo';
import Nieve from '../navidad/Nieve';
import BarraInferior from '../BarraInferior';

/** Todo lo que vive detrás (o encima) de las páginas y no cambia al
 * navegar: el agua, los logos que flotan, la nieve, el puntero y la barra
 * de abajo del celular.
 *
 * Se monta UNA vez, en App, afuera de las rutas. Si viviera dentro de cada
 * página, cada cambio de página crearía un contexto de WebGL nuevo (los
 * navegadores aguantan unos 16 vivos), volvería a sortear la nieve y el
 * puntero desaparecería hasta mover el mouse. */
const navidad = esNavidad();

export default function FondoDelSitio() {
  useBrilloQueSigue();
  return (
    <>
      <FondoDeAgua />
      <LogosEnElAgua />
      {navidad && <Nieve />}
      <BarraInferior />
      <CursorLogo />
    </>
  );
}
