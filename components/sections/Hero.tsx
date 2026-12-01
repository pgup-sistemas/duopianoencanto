'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { siteConfig } from '@/data/site';
import styles from './Hero.module.css';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

export default function Hero() {
  const contactHref = siteConfig.whatsapp
    ? `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`
    : siteConfig.whatsappFallback;

  return (
    <section className={styles.hero} aria-label="Apresentação do Duo PianoEncanto">
      <div className={styles.background} aria-hidden="true" />
      <div className={styles.decorLine} aria-hidden="true" />

      <div className={styles.content}>
        <motion.span
          className={styles.eyebrow}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.1}
        >
          Porto Velho, Rondônia
        </motion.span>

        <motion.h1
          className={styles.title}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.25}
        >
          Duo Piano<em>Encanto</em>
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.4}
        >
          Soprano lírica e piano para momentos inesquecíveis
        </motion.p>

        <motion.p
          className={styles.description}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.55}
        >
          Casamentos, cerimônias e eventos privados com a sofisticação
          da música clássica e a emoção da voz lírica ao vivo.
        </motion.p>

        <motion.div
          className={styles.actions}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.7}
        >
          <a
            href={contactHref}
            className={styles.btnPrimary}
            target="_blank"
            rel="noopener noreferrer"
          >
            Solicitar Orçamento
          </a>
          <Link href="/#sobre" className={styles.btnSecondary}>
            Conhecer o Duo
          </Link>
        </motion.div>

        <motion.div
          className={styles.artists}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.85}
        >
          <div className={styles.artistInfo}>
            <p className={styles.artistName}>Lívia Lavorente</p>
            <p className={styles.artistRole}>Soprano Lírica</p>
          </div>
          <div className={styles.divider} aria-hidden="true" />
          <div className={styles.artistInfo}>
            <p className={styles.artistName}>Edilson Schultz</p>
            <p className={styles.artistRole}>Pianista</p>
          </div>
        </motion.div>
      </div>

      <div className={styles.scrollIndicator} aria-hidden="true">
        <span>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
