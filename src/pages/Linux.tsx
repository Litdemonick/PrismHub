import { Lock } from 'lucide-react';
import PlataformaBloqueada from '../components/PlataformaBloqueada';
import { LinuxIcon } from '../components/PlatformIcons';
import { useLang } from '../lib/i18n';

// Linux está SIN VERIFICAR: todavía no se probó que la app funcione ahí, así
// que esta página no ofrece el .tar.gz ni los comandos de instalación.
const copy = {
  es: {
    title: 'PrismHub en Linux',
    badge: 'Sin verificar',
    body: 'Todavía no se probó que PrismHub funcione en Linux, así que por ahora no se puede instalar. Cuando esté verificado, acá van a aparecer la descarga y el comando de instalación.',
    back: 'Ver dónde se puede instalar',
  },
  en: {
    title: 'PrismHub on Linux',
    badge: 'Not verified',
    body: "PrismHub hasn't been tested on Linux yet, so it can't be installed for now. Once it's verified, the download and the install command will show up here.",
    back: 'See where it can be installed',
  },
} as const;

export default function Linux() {
  const { lang } = useLang();
  const c = copy[lang];
  return (
    <PlataformaBloqueada
      icono={<LinuxIcon className="h-7 w-7" />}
      titulo={c.title}
      etiqueta={c.badge}
      iconoEtiqueta={<Lock className="h-3.5 w-3.5" />}
      cuerpo={c.body}
      volver={c.back}
    />
  );
}
