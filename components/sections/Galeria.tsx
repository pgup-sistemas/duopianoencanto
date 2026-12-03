'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { galeria as galeriaStatic } from '@/data/galeria';
import styles from './Galeria.module.css';

export default function Galeria() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [galeria, setGaleria] = useState(galeriaStatic);

  useEffect(() => {
    fetch('/api/conteudo/galeria')
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (Array.isArray(data) && data.length > 0) setGaleria(data); })
      .catch(() => {});
  }, []);

  const openLightbox = (i: number) => setLightboxIdx(i);
  const closeLightbox = () => setLightboxIdx(null);

  const prev = useCallback(() => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx - 1 + galeria.length) % galeria.length);
  }, [lightboxIdx]);

  const next = useCallback(() => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx + 1) % galeria.length);
  }, [lightboxIdx]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxIdx, prev, next]);

  // Bloquear scroll quando lightbox aberto
  useEffect(() => {
    document.body.style.overflow = lightboxIdx !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxIdx]);

  const temFotosReais = galeria.some((f) => !f.src.includes('placeholder'));

  return (
    <>
      <section id="galeria" className={styles.section} ref={ref}>
        <div className={styles.inner}>
          <motion.div
            className={styles.header}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.eyebrow}>Momentos</span>
            <h2 className={styles.heading}>Galeria de Fotos</h2>
          </motion.div>

          <div className={styles.grid}>
            {galeria.map((foto, i) => (
              <motion.div
                key={foto.src}
                className={styles.item}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.05 * i }}
                onClick={() => openLightbox(i)}
                role="button"
                tabIndex={0}
                aria-label={`Abrir foto: ${foto.alt}`}
                onKeyDown={(e) => e.key === 'Enter' && openLightbox(i)}
              >
                <div className={styles.placeholder} aria-hidden="true">
                  <ImageIcon size={i === 0 ? 48 : 32} />
                  <span className={styles.placeholderLabel}>{foto.alt}</span>
                </div>
                <div className={styles.overlay} aria-hidden="true">
                  <ZoomIn size={28} className={styles.overlayIcon} />
                </div>
                {foto.categoria && (
                  <span className={styles.categoria}>{foto.categoria}</span>
                )}
              </motion.div>
            ))}
          </div>

          {!temFotosReais && (
            <p className={styles.note}>
              Fotos reais serão adicionadas assim que fornecidas pelo cliente.
            </p>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de fotos"
          onClick={closeLightbox}
        >
          <div
            className={styles.lightboxPlaceholder}
            onClick={(e) => e.stopPropagation()}
            aria-label={galeria[lightboxIdx].alt}
          >
            <ImageIcon size={64} />
          </div>

          <button className={styles.lightboxClose} onClick={closeLightbox} aria-label="Fechar">
            <X size={24} />
          </button>

          {galeria.length > 1 && (
            <>
              <button
                className={`${styles.lightboxNav} ${styles.lightboxPrev}`}
                onClick={(e) => { e.stopPropagation(); prev(); }}
                aria-label="Foto anterior"
              >
                <ChevronLeft size={32} />
              </button>
              <button
                className={`${styles.lightboxNav} ${styles.lightboxNext}`}
                onClick={(e) => { e.stopPropagation(); next(); }}
                aria-label="Próxima foto"
              >
                <ChevronRight size={32} />
              </button>
            </>
          )}

          <p className={styles.lightboxCaption}>
            {galeria[lightboxIdx].alt} — {lightboxIdx + 1}/{galeria.length}
          </p>
        </div>
      )}
    </>
  );
}
