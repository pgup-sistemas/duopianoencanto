'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { ArrowRight, User } from 'lucide-react';
import { artistas } from '@/data/artistas';
import styles from './Artistas.module.css';

const tagsPorArtista: Record<string, string[]> = {
  'livia-lavorente': ['Soprano lírica', 'Belting', 'Regência', 'Docência'],
  'edilson-schultz': ['Piano erudito', 'Camerata UNIR', 'Composição', 'Docência'],
};

export default function Artistas() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [fotos, setFotos] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch('/api/artistas-fotos')
      .then(r => r.ok ? r.json() : {})
      .then(data => setFotos(data))
      .catch(() => {});
  }, []);

  return (
    <section id="artistas" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.eyebrow}>Os Músicos</span>
          <h2 className={styles.heading}>Conheça os Artistas</h2>
        </motion.div>

        <div className={styles.grid}>
          {artistas.map((artista, i) => (
            <motion.div
              key={artista.slug}
              className={styles.card}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.15 }}
            >
              <div className={styles.photoPlaceholder} aria-label={`Foto de ${artista.nome}`}>
                {(fotos[artista.slug] || artista.foto) && !(fotos[artista.slug] || artista.foto).includes('placeholder') ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={fotos[artista.slug] || artista.foto} alt={artista.nome} className={styles.photoImg} />
                ) : (
                  <User size={64} className={styles.photoIcon} aria-hidden="true" />
                )}
              </div>

              <div className={styles.cardBody}>
                <span className={styles.cardRole}>{artista.instrumento}</span>
                <h3 className={styles.cardName}>{artista.nome}</h3>

                <div className={styles.cardTags}>
                  {(tagsPorArtista[artista.slug] ?? []).map((tag) => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>

                <Link
                  href={`/artistas/${artista.slug}`}
                  className={styles.cardLink}
                  aria-label={`Ver perfil completo de ${artista.nome}`}
                >
                  Ver perfil completo
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
