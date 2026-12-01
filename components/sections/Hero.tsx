'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { siteConfig } from '@/data/site';
import styles from './Hero.module.css';

const ease = [0.22, 1, 0.36, 1] as const;

const anim = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
});

// Imagens de piano e canto lírico (Unsplash — gratuitas, alta qualidade)
const slides = [
  {
    src: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1920&q=85&auto=format&fit=crop',
    alt: 'Piano de cauda em sala de concertos',
  },
  {
    src: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1920&q=85&auto=format&fit=crop',
    alt: 'Pianista em apresentação',
  },
  {
    src: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1920&q=85&auto=format&fit=crop',
    alt: 'Soprano em performance lírica',
  },
  {
    src: 'https://images.unsplash.com/photo-1468164016595-6108e4c60c8b?w=1920&q=85&auto=format&fit=crop',
    alt: 'Concerto de música clássica',
  },
];

const INTERVAL = 6000; // ms por slide

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((i) => (i + 1) % slides.length);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, []);

  const contactHref = siteConfig.whatsapp
    ? `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`
    : siteConfig.whatsappFallback;

  return (
    <section className={styles.hero} aria-label="Apresentação do Duo PianoEncanto">

      {/* Slideshow Ken Burns */}
      <div className={styles.slideshow} aria-hidden="true">
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className={`${styles.slide} ${i === current ? styles.active : ''}`}
            style={{ backgroundImage: `url(${slide.src})` }}
            role="img"
            aria-label={slide.alt}
          />
        ))}
      </div>

      {/* Overlay escuro */}
      <div className={styles.background} aria-hidden="true" />
      <div className={styles.decorLine} aria-hidden="true" />

      <div className={styles.content}>
        <motion.span className={styles.eyebrow} {...anim(0.1)}>
          Porto Velho, Rondônia
        </motion.span>

        <motion.h1 className={styles.title} {...anim(0.25)}>
          Duo Piano<em>Encanto</em>
        </motion.h1>

        <motion.p className={styles.subtitle} {...anim(0.4)}>
          Soprano lírica e piano para momentos inesquecíveis
        </motion.p>

        <motion.p className={styles.description} {...anim(0.55)}>
          Casamentos, cerimônias e eventos privados com a sofisticação
          da música clássica e a emoção da voz lírica ao vivo.
        </motion.p>

        <motion.div className={styles.actions} {...anim(0.7)}>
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

        <motion.div className={styles.artists} {...anim(0.85)}>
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

        {/* Dots de navegação */}
        <div className={styles.dots} aria-hidden="true">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className={styles.scrollIndicator} aria-hidden="true">
        <span>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
