import { useBrilloQueSigue } from '../../lib/brilloQueSigue';
import { esNavidad } from '../../lib/temporada';
import CursorLogo from './CursorLogo';
import BarraInferior from '../BarraInferior';

/** Lo que vive detrás (o encima) de las páginas y no cambia al navegar: el
 * fondo, la nieve en las fiestas, el puntero y la barra de abajo del celular.
 *
 * El fondo es una imagen quieta: las portadas de las zonas, muy tenues. Antes
 * era agua dibujada en vivo, y repetir ese cálculo en toda la pantalla en cada
 * cuadro trababa la página al desplazarse. La nieve son dos dibujos que la
 * placa de video solo desliza: no se vuelve a pintar nada. */
const navidad = esNavidad();

export default function FondoDelSitio() {
  useBrilloQueSigue();
  return (
    <>
      <div aria-hidden="true" className="fondo-del-sitio" />
      {navidad && (
        <div aria-hidden="true" className="nieve">
          <span />
          <span />
        </div>
      )}
      <BarraInferior />
      <CursorLogo />
    </>
  );
}
