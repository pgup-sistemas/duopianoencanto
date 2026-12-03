'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Play, ExternalLink } from 'lucide-react';
import { videos as videosStatic } from '@/data/videos';
import { siteConfig } from '@/data/site';
import styles from './Videos.module.css';

const isPlaceholder = (id: string) => id.startsWith('placeholder');

// Imagens de fundo para os placeholders (Unsplash — concertos/música)
const placeholderBgs = [
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800&q=75&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=75&auto=format&fit=crop',
];

export default function Videos() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [videos, setVideos] = useState(videosStatic);

  useEffect(() => {
    fetch('/api/conteudo/videos')
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (Array.isArray(data) && data.length > 0) setVideos(data); })
      .catch(() => {});
  }, []);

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
                    <div
                      className={styles.thumbBg}
                      style={{ backgroundImage: `url(${placeholderBgs[i % placeholderBgs.length]})` }}
                      aria-hidden="true"
                    />
                    <div className={styles.thumbBgOverlay} aria-hidden="true" />
                    <div className={styles.playCircle}>
                      <Play size={22} fill="currentColor" aria-hidden="true" />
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
