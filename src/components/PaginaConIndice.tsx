import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLang } from '../lib/i18n';

/** Páginas de lectura (Docs, Extensiones, Licencia, FAQ) en una PC ancha:
 * a la izquierda un índice fijo que acompaña al deslizar, y el contenido a
 * la derecha — en vez de una columna angosta con los costados vacíos.
 *
 * El índice se arma solo: toma cada elemento con data-indice="Título" que
 * haya en el contenido, le asegura un id, resalta el que se está leyendo y
 * lleva a cada uno con un clic. Así ninguna página mantiene una lista
 * aparte que se desfase de sus títulos.
 *
 * Por debajo de 1280 px (celular, tablet, ventana chica) no hay columna:
 * el contenido ocupa todo el ancho, igual que antes. `extra` es lo que va
 * debajo del índice (un buscador, un resumen, un contacto). */
export default function PaginaConIndice({ children, extra }: { children: ReactNode; extra?: ReactNode }) {
  const { t, lang } = useLang();
  const contenido = useRef<HTMLDivElement>(null);
  const [entradas, setEntradas] = useState<{ id: string; texto: string }[]>([]);
  const [activa, setActiva] = useState<string | null>(null);

  // Los títulos dependen del idioma: se vuelven a leer al cambiarlo.
  useEffect(() => {
    const raiz = contenido.current;
    if (!raiz) return;
    const marcas = Array.from(raiz.querySelectorAll<HTMLElement>('[data-indice]'));
    const lista = marcas.map((el, i) => {
      if (!el.id) el.id = `seccion-${i + 1}`;
      return { id: el.id, texto: el.dataset.indice ?? '' };
    });
    setEntradas(lista);

    // La sección activa es la que cruza la franja de arriba de la pantalla.
    const vigia = new IntersectionObserver(
      (cambios) => {
        const visible = cambios.find((c) => c.isIntersecting);
        if (visible) setActiva(visible.target.id);
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );
    marcas.forEach((el) => vigia.observe(el));
    return () => vigia.disconnect();
  }, [lang]);

  const ir = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiva(id);
  };

  return (
    <div className="mx-auto w-full max-w-6xl xl:grid xl:grid-cols-[250px_minmax(0,1fr)] xl:gap-12">
      <aside className="hidden xl:block">
        <div className="sticky top-28 flex flex-col gap-4">
          {entradas.length > 1 && (
            <nav aria-label={t('indice.titulo')} className="surface rounded-2xl p-3">
              <p
                className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent)' }}
              >
                {t('indice.titulo')}
              </p>
              <ul className="flex flex-col gap-0.5">
                {entradas.map((e) => {
                  const esta = e.id === activa;
                  return (
                    <li key={e.id}>
                      <button
                        type="button"
                        onClick={() => ir(e.id)}
                        className="relative w-full rounded-xl px-3 py-2 text-left text-[13px] font-medium leading-snug transition-colors"
                        style={{
                          color: esta ? 'var(--text)' : 'var(--text-muted)',
                          background: esta ? 'color-mix(in srgb, var(--accent) 16%, transparent)' : 'transparent',
                        }}
                      >
                        {esta && (
                          <span
                            className="absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-full"
                            style={{ background: 'linear-gradient(180deg, var(--accent), var(--accent-2))' }}
                          />
                        )}
                        {e.texto}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
          {extra}
        </div>
      </aside>
      <div ref={contenido} className="min-w-0">
        {children}
      </div>
    </div>
  );
}
