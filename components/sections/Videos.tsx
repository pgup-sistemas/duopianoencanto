'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Play, ExternalLink } from 'lucide-react';
import { videos } from '@/data/videos';
import { siteConfig } from '@/data/site';
import styles from './Videos.module.css';

const isPlaceholder = (id: string) => id.startsWith('placeholder');

export default function Videos() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="videos" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.eyebrow}>Assista</span>
          <h2 className={styles.heading}>Vídeos e Apresentações</h2>
        </motion.div>

        <div className={styles.grid}>
          {videos.map((video, i) => (
            <motion.div
              key={video.youtubeId}
              className={styles.card}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.1 }}
            >
              <div className={styles.thumbWrap}>
                {isPlaceholder(video.youtubeId) ? (
                  <div className={styles.thumbPlaceholder} aria-label={`Vídeo: ${video.titulo}`}>
                    <div className={styles.playCircle}>
                      <Play size={20} fill="currentColor" aria-hidden="true" />
                    </div>
                    <span className={styles.thumbLabel}>Em breve</span>
                  </div>
                ) : (
                  <iframe
                    src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0&modestbranding=1`}
                    title={video.titulo}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                )}
              </div>

              <div className={styles.cardInfo}>
                {video.ano && <span className={styles.cardYear}>{video.ano}</span>}
                <h3 className={styles.cardTitle}>{video.titulo}</h3>
                {video.descricao && <p className={styles.cardDesc}>{video.descricao}</p>}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.a
          href={siteConfig.social.youtube}
          className={styles.channelLink}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.6 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          aria-label="Ver todos os vídeos no canal do YouTube"
        >
          <ExternalLink size={14} aria-hidden="true" />
          Ver canal completo no YouTube
        </motion.a>
      </div>
    </section>
  );
}
