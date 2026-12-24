import type { ReactNode } from 'react';

/** La etiqueta chica que va arriba de cada título de sección. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div
      className="mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-center text-[11px] font-semibold uppercase leading-snug tracking-[0.12em]"
      style={{
        borderColor: 'color-mix(in srgb, var(--accent) 35%, var(--border))',
        color: 'var(--accent)',
        background: 'color-mix(in srgb, var(--accent) 8%, transparent)',
      }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
      {children}
    </div>
  );
}

/** Título de sección: etiqueta, título y bajada, centrados o a la izquierda. */
export function TituloDeSeccion({
  etiqueta,
  titulo,
  bajada,
  centrado = false,
}: {
  etiqueta: string;
  titulo: string;
  bajada?: string;
  centrado?: boolean;
}) {
  return (
    <div className={centrado ? 'mx-auto mb-12 max-w-2xl text-center' : 'mb-12 max-w-2xl'}>
      <Eyebrow>{etiqueta}</Eyebrow>
      <h2 className="text-spectrum-anim font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-4xl">{titulo}</h2>
      {bajada && (
        <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-muted)' }}>
          {bajada}
        </p>
      )}
    </div>
  );
}
