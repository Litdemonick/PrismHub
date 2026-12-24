import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import Layout from './Layout';

/** La página de una plataforma que todavía no se puede instalar (Android en
 * rediseño, Linux sin verificar): dice por qué, sin ofrecer ningún archivo
 * ni comando, y lleva de vuelta a las que sí. */
export default function PlataformaBloqueada({
  icono,
  titulo,
  etiqueta,
  iconoEtiqueta,
  cuerpo,
  extra,
  volver,
}: {
  icono: ReactNode;
  titulo: string;
  etiqueta: string;
  iconoEtiqueta: ReactNode;
  cuerpo: string;
  extra?: ReactNode;
  volver: string;
}) {
  return (
    <Layout>
      <section className="px-5 py-16 md:px-10 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="surface relative mx-auto max-w-xl overflow-hidden rounded-[28px] p-8 text-center sm:p-10"
        >
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{ background: 'color-mix(in srgb, var(--accent) 25%, transparent)' }}
          />
          <div className="relative">
            <span
              className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl"
              style={{ background: 'var(--surface-2)', color: 'var(--text-faint)' }}
            >
              {icono}
            </span>
            <h1 className="text-spectrum-anim font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">{titulo}</h1>
            <span
              className="mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide"
              style={{ background: 'var(--surface-2)', color: 'var(--text-faint)' }}
            >
              {iconoEtiqueta}
              {etiqueta}
            </span>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {cuerpo}
            </p>
            {extra}
            <Link
              to="/#descargar"
              className="btn-prisma mt-8 inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {volver}
            </Link>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
}
