import { Clock, Tv } from 'lucide-react';
import PlataformaBloqueada from '../components/PlataformaBloqueada';
import { AndroidIcon } from '../components/PlatformIcons';
import { useLang } from '../lib/i18n';

// Android se está REDISEÑANDO: esta página no ofrece ningún APK mientras
// tanto. La instalación vuelve cuando el rediseño esté terminado y probado
// (la versión anterior de esta página, con los APK por arquitectura, quedó
// en el historial del repo para recuperarla entonces).
const copy = {
  es: {
    title: 'PrismHub en celular y tablet',
    badge: 'Próximamente',
    body: 'La app de Android para celulares y tablets se está rediseñando, así que por ahora no se puede instalar desde acá. Vuelve cuando el rediseño esté terminado y probado — mientras tanto, PrismHub está disponible en Windows y en televisores.',
    tv: '¿Tenés un televisor? La app de Android TV ya se puede instalar: está en la página de televisores.',
    back: 'Ver dónde se puede instalar',
  },
  en: {
    title: 'PrismHub on phone and tablet',
    badge: 'Coming soon',
    body: "The Android app for phones and tablets is being redesigned, so it can't be installed from here for now. It comes back once the redesign is finished and tested — meanwhile, PrismHub is available on Windows and on TVs.",
    tv: "Got a TV? The Android TV app can already be installed: see the TV page.",
    back: 'See where it can be installed',
  },
} as const;

export default function Android() {
  const { lang } = useLang();
  const c = copy[lang];
  return (
    <PlataformaBloqueada
      icono={<AndroidIcon className="h-7 w-7" />}
      titulo={c.title}
      etiqueta={c.badge}
      iconoEtiqueta={<Clock className="h-3.5 w-3.5" />}
      cuerpo={c.body}
      extra={
        <p className="mx-auto mt-5 flex max-w-md items-start justify-center gap-2 text-xs leading-relaxed" style={{ color: 'var(--text-faint)' }}>
          <Tv className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {c.tv}
        </p>
      }
      volver={c.back}
    />
  );
}
