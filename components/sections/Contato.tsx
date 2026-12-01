'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Share2, MessageCircle, MapPin } from 'lucide-react';
import { siteConfig } from '@/data/site';
import styles from './Contato.module.css';

export default function Contato() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const contactHref = siteConfig.whatsapp
    ? `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`
    : siteConfig.whatsappFallback;

  return (
    <section id="contato" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <motion.span
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Fale Conosco
        </motion.span>

        <motion.h2
          className={styles.heading}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          Vamos criar algo<br /><em>inesquecível</em>
        </motion.h2>

        <motion.p
          className={styles.body}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          Entre em contato para saber mais sobre disponibilidade, repertório
          e valores. Respondemos em até 24 horas.
        </motion.p>

        <motion.div
          className={styles.buttons}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        >
          <a
            href={contactHref}
            className={styles.btnWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={siteConfig.social.instagram}
            className={styles.btnInstagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram do Duo PianoEncanto (@duopianoencanto)"
          >
            <Share2 size={16} aria-hidden="true" />
            Instagram
          </a>
        </motion.div>

        <motion.p
          className={styles.location}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.7 } : {}}
          transition={{ duration: 0.7, delay: 0.45 }}
        >
          <MapPin size={14} aria-hidden="true" />
          Porto Velho, Rondônia — Brasil
        </motion.p>
      </div>
    </section>
  );
}
