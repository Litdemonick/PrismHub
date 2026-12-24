import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Nieve from './navidad/Nieve';
import Guirnalda from './navidad/Guirnalda';
import FondoDeAgua from './fondo/FondoDeAgua';
import LogosEnElAgua from './fondo/LogosEnElAgua';
import { esNavidad } from '../lib/temporada';

/** El armazón de cada página: el agua de fondo con los logos flotando,
 * navbar, contenido y pie. Un solo lugar decide cómo se ve el fondo de todo
 * el sitio — y si está vestido de Navidad (nieve y guirnalda), que se decide
 * por la fecha y no a mano. */
const navidad = esNavidad();

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      <FondoDeAgua />
      <LogosEnElAgua />
      {navidad && <Nieve />}
      <Navbar navidad={navidad} />
      {navidad && <Guirnalda />}
      <main>{children}</main>
      <Footer />
    </div>
  );
}
