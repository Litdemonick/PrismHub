import { motion } from 'motion/react';
import Layout from '../components/Layout';
import RequirementsTable from '../components/RequirementsTable';
import Hero from '../components/home/Hero';
import Galeria from '../components/home/Galeria';
import Zonas from '../components/home/Zonas';
import Funciones from '../components/home/Funciones';
import Descargas from '../components/home/Descargas';
import { Eyebrow } from '../components/home/comun';
import { fadeUp } from '../lib/animaciones';
import { useLang } from '../lib/i18n';

function Requisitos() {
  const { t } = useLang();
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" style={{ background: 'color-mix(in srgb, var(--bg-soft) 70%, transparent)' }}>
      <motion.div {...fadeUp} className="mx-auto mb-10 max-w-4xl text-center">
        <Eyebrow>{t('requirements.eyebrow')}</Eyebrow>
      </motion.div>
      <RequirementsTable />
    </section>
  );
}

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Galeria />
      <Zonas />
      <Funciones />
      <Requisitos />
      <Descargas />
    </Layout>
  );
}
