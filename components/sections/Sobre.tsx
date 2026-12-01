'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import styles from './Sobre.module.css';

const stats = [
  { number: '5+', label: 'Edições do Encanto de Natal' },
  { number: '4', label: 'Grandes obras líricas' },
  { number: '6', label: 'Corais e ensembles' },
  { number: '10+', label: 'Anos de trajetória no palco' },
];

export default function Sobre() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="sobre" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <motion.div
          className={styles.textCol}
          initial={{ opacity: 0, x: -32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.eyebrow}>Sobre o Duo</span>
          <h2 className={styles.heading}>
            Música clássica com<br />
            <em>alma e emoção</em>
          </h2>
          <div className={styles.divider} />
          <p className={styles.body}>
            O Duo PianoEncanto nasceu da união entre a soprano lírica{' '}
            <strong>Lívia Lavorente</strong> e o pianista{' '}
            <strong>Edilson Schultz</strong> — dois músicos com décadas de formação
            erudita e experiência em palcos de Brasília, Bahia e Rondônia.
          </p>
          <p className={styles.body}>
            Especializados em criar atmosferas únicas para casamentos, cerimônias
            religiosas e eventos privados, o duo combina a potência expressiva da
            voz lírica com a sensibilidade do piano, entregando uma experiência
            musical inesquecível.
          </p>
          <Link href="/participacoes" className={styles.cta}>
            Ver trajetória completa
          </Link>
        </motion.div>

        <motion.div
          className={styles.statsCol}
          initial={{ opacity: 0, x: 32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <p className={styles.statNumber}>{s.number}</p>
              <p className={styles.statLabel}>{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
