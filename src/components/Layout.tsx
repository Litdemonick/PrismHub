import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Guirnalda from './navidad/Guirnalda';
import { esNavidad } from '../lib/temporada';

/** El armazón de cada página: navbar, guirnalda, contenido y pie. Lo que
 * no cambia al navegar (el fondo, la nieve, el puntero, la barra de abajo)
 * vive en FondoDelSitio, montado una sola vez en App. Si está vestido de
 * Navidad se decide por la fecha y no a mano. */
const navidad = esNavidad();
// La clase en <html> deja que el CSS vista de fiesta lo que haga falta
// (los títulos, por ejemplo) sin pasar la fecha por cada componente.
if (typeof document !== 'undefined') document.documentElement.classList.toggle('navidad', navidad);

export default function Layout({ children }: { children: ReactNode }) {
  return (
    // En el celular, espacio abajo para la barra de navegación y la zona
    // segura del teléfono, así el pie nunca queda tapado.
    <div className="relative min-h-screen w-full overflow-x-clip pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      <Navbar navidad={navidad} />
      {navidad && <Guirnalda />}
      <main>{children}</main>
      <Footer />
    </div>
  );
}
