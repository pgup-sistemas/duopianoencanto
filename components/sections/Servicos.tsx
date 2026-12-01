'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Music, Star, Mic2, Piano, Calendar } from 'lucide-react';
import { siteConfig } from '@/data/site';
import styles from './Servicos.module.css';

const servicos = [
  {
    icon: Heart,
    title: 'Casamentos',
    desc: 'Uma trilha sonora à altura do momento mais especial da sua vida. Do cortejo ao primeiro dance.',
    items: ['Cerimônia civil ou religiosa', 'Entrada da noiva', 'Músicas sacras e românticas', 'Personalização do repertório'],
    img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80&auto=format&fit=crop',
  },
  {
    icon: Music,
    title: 'Cerimônias Religiosas',
    desc: 'Música sacra com reverência e beleza, elevando cada momento da celebração.',
    items: ['Missas e cultos', 'Batizados e crismas', 'Obras do repertório sacro clássico', 'Repertório personalizado'],
    img: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=800&q=80&auto=format&fit=crop',
  },
  {
    icon: Star,
    title: 'Eventos Privados',
    desc: 'Sofisticação e elegância para aniversários, recepções corporativas e jantares especiais.',
    items: ['Jantares e recepções', 'Festas de aniversário', 'Eventos corporativos', 'Coquetéis e lounges'],
    img: 'https://images.unsplash.com/photo-1511795409834-432f7b1728c2?w=800&q=80&auto=format&fit=crop',
  },
  {
    icon: Mic2,
    title: 'Concertos e Recitais',
    desc: 'Apresentações com repertório erudito e lírico para platéias exigentes.',
    items: ['Árias de ópera', 'Lieder e música de câmara', 'Repertório brasileiro erudito', 'Obras do séc. XVII ao XXI'],
    img: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800&q=80&auto=format&fit=crop',
  },
  {
    icon: Piano,
    title: 'Repertório Personalizado',
    desc: 'Músicas especiais escolhidas ou arranjadas sob medida para o seu evento.',
    items: ['Música popular sofisticada', 'Versões líricas de clássicos', 'Arranjos exclusivos', 'Consulta prévia incluída'],
    img: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&q=80&auto=format&fit=crop',
  },
  {
    icon: Calendar,
    title: 'Consulta e Orçamento',
    desc: 'Atendimento personalizado para entender suas necessidades e criar a experiência ideal.',
    items: ['Sem custo inicial', 'Resposta em até 24h', 'Proposta detalhada', 'Flexibilidade de horários'],
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80&auto=format&fit=crop',
  },
];

export default function Servicos() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const contactHref = siteConfig.whatsapp
    ? `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`
    : siteConfig.whatsappFallback;

  return (
    <section id="servicos" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.eyebrow}>O que oferecemos</span>
          <h2 className={styles.heading}>Serviços</h2>
          <p className={styles.subheading}>
            Música ao vivo com a qualidade da formação erudita e a sensibilidade
            de quem entende que cada evento é único.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {servicos.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                className={styles.card}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.08 }}
              >
                {/* Imagem de fundo */}
                <div
                  className={styles.cardBg}
                  style={{ backgroundImage: `url(${s.img})` }}
                  aria-hidden="true"
                />
                {/* Overlay base */}
                <div className={styles.cardOverlay} aria-hidden="true" />

                {/* Conteúdo sempre visível */}
                <div className={styles.cardTop}>
                  <div className={styles.cardIconWrap} aria-hidden="true">
                    <Icon size={26} className={styles.cardIcon} />
                  </div>
                  <h3 className={styles.cardTitle}>{s.title}</h3>
                </div>

                {/* Conteúdo que surge no hover */}
                <div className={styles.cardReveal}>
                  <p className={styles.cardDesc}>{s.desc}</p>
                  <ul className={styles.cardItems}>
                    {s.items.map((item) => (
                      <li key={item} className={styles.cardItem}>{item}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className={styles.cta}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
        >
          <p className={styles.ctaText}>
            Vamos tornar o seu evento inesquecível?
          </p>
          <a
            href={contactHref}
            className={styles.ctaButton}
            target="_blank"
            rel="noopener noreferrer"
          >
            Solicitar Orçamento
          </a>
        </motion.div>
      </div>
    </section>
  );
}
