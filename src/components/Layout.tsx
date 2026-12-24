import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import BarraInferior from './BarraInferior';
import { useBrilloQueSigue } from '../lib/brilloQueSigue';
import Nieve from './navidad/Nieve';
import Guirnalda from './navidad/Guirnalda';
import FondoDeAgua from './fondo/FondoDeAgua';
import LogosEnElAgua from './fondo/LogosEnElAgua';
import CursorNeon from './fondo/CursorNeon';
import { esNavidad } from '../lib/temporada';

/** El armazón de cada página: el agua de fondo con los logos flotando,
 * navbar, contenido y pie. Un solo lugar decide cómo se ve el fondo de todo
 * el sitio — y si está vestido de Navidad (nieve y guirnalda), que se decide
 * por la fecha y no a mano. */
const navidad = esNavidad();
// La clase en <html> deja que el CSS vista de fiesta lo que haga falta
// (los títulos, por ejemplo) sin pasar la fecha por cada componente.
if (typeof document !== 'undefined') document.documentElement.classList.toggle('navidad', navidad);

export default function Layout({ children }: { children: ReactNode }) {
  useBrilloQueSigue();
  return (
    // En el celular, espacio abajo para la barra de navegación y la zona
    // segura del teléfono, así el pie nunca queda tapado.
    <div className="relative min-h-screen w-full overflow-x-clip pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      <FondoDeAgua />
      <LogosEnElAgua />
      {navidad && <Nieve />}
      <Navbar navidad={navidad} />
      {navidad && <Guirnalda />}
      <main>{children}</main>
      <Footer />
      <BarraInferior />
      <CursorNeon />
    </div>
  );
}
