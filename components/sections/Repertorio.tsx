'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Play, Pause, Music, ChevronDown } from 'lucide-react';
import { repertorio as repertorioStatic, categoriasLabel, type CategoriaRepertorio } from '@/data/repertorio';
import styles from './Repertorio.module.css';

type Filtro = 'todos' | CategoriaRepertorio;

export default function Repertorio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [repertorio, setRepertorio] = useState(repertorioStatic);

  useEffect(() => {
    fetch('/api/conteudo/repertorio')
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (Array.isArray(data) && data.length > 0) setRepertorio(data); })
      .catch(() => {});
  }, []);

  const [filtro, setFiltro] = useState<Filtro>('todos');
  const [playingIdx, setPlayingIdx] = useState<number | null>(null);
  const [progresso, setProgresso] = useState<Record<number, number>>({});
  const [expandido, setExpandido] = useState(false);
  const audioRefs = useRef<Record<number, HTMLAudioElement>>({});

  const pecasFiltradas = repertorio.filter(
    (p) => filtro === 'todos' || p.categoria === filtro
  );
  const exibidas = expandido ? pecasFiltradas : pecasFiltradas.slice(0, 8);

  const togglePlay = useCallback((idx: number, audioSrc?: string) => {
    if (!audioSrc) return;

    // Pausa o anterior
    if (playingIdx !== null && playingIdx !== idx) {
      audioRefs.current[playingIdx]?.pause();
    }

    const audio = audioRefs.current[idx];
    if (!audio) return;

    if (playingIdx === idx && !audio.paused) {
      audio.pause();
      setPlayingIdx(null);
    } else {
      audio.play().catch(() => null);
      setPlayingIdx(idx);
    }
  }, [playingIdx]);

  const handleTimeUpdate = (idx: number) => {
    const audio = audioRefs.current[idx];
    if (!audio || !audio.duration) return;
    setProgresso((prev) => ({ ...prev, [idx]: (audio.currentTime / audio.duration) * 100 }));
  };

  const handleEnded = (idx: number) => {
    setPlayingIdx(null);
    setProgresso((prev) => ({ ...prev, [idx]: 0 }));
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>, idx: number) => {
    const audio = audioRefs.current[idx];
    if (!audio || !audio.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    audio.currentTime = pct * audio.duration;
  };

  const categorias = Array.from(new Set(repertorio.map((p) => p.categoria)));

  return (
    <section id="repertorio" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.eyebrow}>Repertório</span>
          <h2 className={styles.heading}>Obras Interpretadas</h2>
          <p className={styles.sub}>
            Um repertório construído ao longo de anos de formação erudita — do sacro ao operístico,
            do romântico ao popular erudito. Personalizamos a seleção para cada evento.
          </p>
        </motion.div>

        {/* Filtros */}
        <motion.div
          className={styles.filtros}
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <button
            className={`${styles.filtroBtn} ${filtro === 'todos' ? styles.filtroAtivo : ''}`}
            onClick={() => { setFiltro('todos'); setExpandido(false); }}
          >
            Todos
          </button>
          {categorias.map((cat) => (
            <button
              key={cat}
              className={`${styles.filtroBtn} ${filtro === cat ? styles.filtroAtivo : ''}`}
              onClick={() => { setFiltro(cat); setExpandido(false); }}
            >
              {categoriasLabel[cat]}
            </button>
          ))}
        </motion.div>

        {/* Lista */}
        <div className={styles.lista}>
          {exibidas.map((peca, i) => {
            const idxGlobal = repertorio.indexOf(peca);
            const temAudio = !!peca.audioSrc;
            const tocando = playingIdx === idxGlobal;
            const prog = progresso[idxGlobal] ?? 0;

            return (
              <motion.div
                key={`${peca.titulo}-${peca.compositor}`}
                className={`${styles.item} ${temAudio ? styles.itemComAudio : ''}`}
                initial={{ opacity: 0, x: -12 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Botão play / ícone */}
                <div
                  className={`${styles.playBtn} ${tocando ? styles.playBtnAtivo : ''} ${!temAudio ? styles.playBtnDisabled : ''}`}
                  onClick={() => togglePlay(idxGlobal, peca.audioSrc)}
                  role={temAudio ? 'button' : undefined}
                  aria-label={temAudio ? (tocando ? 'Pausar' : `Ouvir ${peca.titulo}`) : undefined}
                  tabIndex={temAudio ? 0 : -1}
                  onKeyDown={(e) => e.key === 'Enter' && togglePlay(idxGlobal, peca.audioSrc)}
                >
                  {temAudio ? (
                    tocando ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />
                  ) : (
                    <Music size={14} />
                  )}
                </div>

                {/* Info */}
                <div className={styles.info}>
                  <div className={styles.infoTop}>
                    <span className={styles.titulo}>{peca.titulo}</span>
                    <span className={styles.categoria}>{categoriasLabel[peca.categoria]}</span>
                  </div>
                  <div className={styles.infoBottom}>
                    <span className={styles.compositor}>{peca.compositor}</span>
                    {peca.nota && <span className={styles.nota}>{peca.nota}</span>}
                  </div>

                  {/* Barra de progresso (só se tiver áudio) */}
                  {temAudio && (
                    <div
                      className={`${styles.progressoBar} ${tocando ? styles.progressoAtivo : ''}`}
                      onClick={(e) => handleSeek(e, idxGlobal)}
                      role="progressbar"
                      aria-valuenow={prog}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div className={styles.progressoFill} style={{ width: `${prog}%` }} />
                    </div>
                  )}
                </div>

                {/* Duração */}
                {peca.duracao && (
                  <span className={styles.duracao}>{peca.duracao}</span>
                )}

                {/* Audio element oculto */}
                {temAudio && (
                  <audio
                    ref={(el) => { if (el) audioRefs.current[idxGlobal] = el; }}
                    src={peca.audioSrc}
                    onTimeUpdate={() => handleTimeUpdate(idxGlobal)}
                    onEnded={() => handleEnded(idxGlobal)}
                    preload="none"
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Ver mais */}
        {pecasFiltradas.length > 8 && (
          <motion.div
            className={styles.verMais}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <button
              className={styles.verMaisBtn}
              onClick={() => setExpandido((v) => !v)}
            >
              {expandido ? 'Ver menos' : `Ver todas as ${pecasFiltradas.length} obras`}
              <ChevronDown
                size={16}
                className={expandido ? styles.chevronUp : ''}
                aria-hidden="true"
              />
            </button>
          </motion.div>
        )}

        {/* Nota de personalização */}
        <motion.p
          className={styles.notaFinal}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.5 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          Repertório adaptável ao estilo e ao roteiro do seu evento. Consulte-nos para sugestões personalizadas.
        </motion.p>
      </div>
    </section>
  );
}
