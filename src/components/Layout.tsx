import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Nieve from './navidad/Nieve';
import Guirnalda from './navidad/Guirnalda';
import PrismasFlotantes from './navidad/PrismasFlotantes';
import { esNavidad } from '../lib/temporada';

/** El armazón de cada página: fondo ambiental fijo, navbar, contenido y pie.
 * Un solo lugar decide cómo se ve el fondo de todo el sitio — y si está
 * vestido de Navidad, que se decide por la fecha y no a mano. */
const navidad = esNavidad();

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      <div className="ambient-glow" />
      <PrismasFlotantes />
      {navidad && <Nieve />}
      <Navbar navidad={navidad} />
      {navidad && <Guirnalda />}
      <main>{children}</main>
      <Footer />
    </div>
  );
}
