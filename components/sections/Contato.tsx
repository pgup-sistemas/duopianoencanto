'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Share2, MessageCircle, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { siteConfig } from '@/data/site';
import styles from './Contato.module.css';

type Status = 'idle' | 'sending' | 'ok' | 'erro';

const EVENTOS = [
  'Casamento',
  'Cerimônia Religiosa',
  'Evento Corporativo',
  'Aniversário / Recepção',
  'Concerto / Recital',
  'Outro',
];

export default function Contato() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [form, setForm] = useState({ nome: '', email: '', telefone: '', evento: '', mensagem: '' });
  const [status, setStatus] = useState<Status>('idle');

  const contactHref = siteConfig.whatsapp
    ? `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`
    : siteConfig.whatsappFallback;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? 'ok' : 'erro');
    } catch {
      setStatus('erro');
    }
  };

  return (
    <section id="contato" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <motion.span
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          >
            Fale Conosco
          </motion.span>

          <motion.h2
            className={styles.heading}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay: 0.1 }}
          >
            Vamos criar algo<br /><em>inesquecível</em>
          </motion.h2>

          <motion.p
            className={styles.body}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay: 0.2 }}
          >
            Entre em contato para saber mais sobre disponibilidade, repertório
            e valores. Respondemos em até 24 horas.
          </motion.p>

          <motion.div
            className={styles.links}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay: 0.3 }}
          >
            <a href={contactHref} className={styles.linkItem} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={15} aria-hidden="true" />
              WhatsApp
            </a>
            <a href={siteConfig.social.instagram} className={styles.linkItem} target="_blank" rel="noopener noreferrer">
              <Share2 size={15} aria-hidden="true" />
              Instagram
            </a>
          </motion.div>

          <motion.p
            className={styles.location}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.5 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <MapPin size={13} aria-hidden="true" />
            Porto Velho, Rondônia — Brasil
          </motion.p>
        </div>

        {/* Formulário */}
        <motion.div
          className={styles.right}
          initial={{ opacity: 0, x: 24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const, delay: 0.15 }}
        >
          {status === 'ok' ? (
            <div className={styles.success}>
              <CheckCircle size={36} className={styles.successIcon} />
              <h3 className={styles.successTitle}>Mensagem enviada!</h3>
              <p className={styles.successBody}>Obrigado pelo contato. Retornaremos em até 24 horas.</p>
              <button className={styles.novaMensagem} onClick={() => { setStatus('idle'); setForm({ nome: '', email: '', telefone: '', evento: '', mensagem: '' }); }}>
                Nova mensagem
              </button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="nome">Nome *</label>
                  <input
                    id="nome" name="nome" type="text" required
                    className={styles.input} placeholder="Seu nome"
                    value={form.nome} onChange={handleChange}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="email">E-mail *</label>
                  <input
                    id="email" name="email" type="email" required
                    className={styles.input} placeholder="seu@email.com"
                    value={form.email} onChange={handleChange}
                  />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="telefone">Telefone / WhatsApp</label>
                  <input
                    id="telefone" name="telefone" type="tel"
                    className={styles.input} placeholder="(69) 9 0000-0000"
                    value={form.telefone} onChange={handleChange}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="evento">Tipo de evento</label>
                  <select
                    id="evento" name="evento"
                    className={`${styles.input} ${styles.select}`}
                    value={form.evento} onChange={handleChange}
                  >
                    <option value="">Selecione...</option>
                    {EVENTOS.map((e) => <option key={e} value={e}>{e}</option>)}
                  </select>
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="mensagem">Mensagem *</label>
                <textarea
                  id="mensagem" name="mensagem" required rows={4}
                  className={`${styles.input} ${styles.textarea}`}
                  placeholder="Conte-nos sobre o seu evento, data, local e o que imagina para a música..."
                  value={form.mensagem} onChange={handleChange}
                />
              </div>

              {status === 'erro' && (
                <p className={styles.erroMsg}>
                  <AlertCircle size={14} /> Falha ao enviar. Tente novamente ou nos contate pelo WhatsApp.
                </p>
              )}

              <button
                type="submit"
                className={styles.btnSubmit}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  'Enviando...'
                ) : (
                  <><Send size={15} aria-hidden="true" /> Enviar mensagem</>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
