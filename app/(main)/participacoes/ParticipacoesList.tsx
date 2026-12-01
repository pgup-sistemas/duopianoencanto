'use client';

import { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { participacoes, type Artista } from '@/data/participacoes';
import styles from './page.module.css';

const filtros: { label: string; value: Artista | 'todos' }[] = [
  { label: 'Todos', value: 'todos' },
  { label: 'Duo PianoEncanto', value: 'duo' },
  { label: 'Lívia Lavorente', value: 'livia' },
  { label: 'Edilson Schultz', value: 'edilson' },
];

const badgeLabel: Record<Artista, string> = {
  duo: 'Duo PianoEncanto',
  livia: 'Lívia Lavorente',
  edilson: 'Edilson Schultz',
};

export default function ParticipacoesList() {
  const [filtro, setFiltro] = useState<Artista | 'todos'>('todos');

  const filtradas = filtro === 'todos'
    ? participacoes
    : participacoes.filter((p) => p.artista === filtro);

  // Agrupar por ano decrescente
  const porAno = filtradas.reduce<Record<number, typeof participacoes>>((acc, p) => {
    if (!acc[p.ano]) acc[p.ano] = [];
    acc[p.ano].push(p);
    return acc;
  }, {});

  const anos = Object.keys(porAno).map(Number).sort((a, b) => b - a);

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filtrar por artista">
        {filtros.map((f) => (
          <button
            key={f.value}
            className={`${styles.filterBtn} ${filtro === f.value ? styles.active : ''}`}
            onClick={() => setFiltro(f.value)}
            aria-pressed={filtro === f.value}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className={styles.timeline}>
        {anos.map((ano) => (
          <div key={ano} className={styles.yearGroup}>
            <div className={styles.yearLabel} aria-hidden="true">{ano}</div>
            <div className={styles.yearEntries}>
              {porAno[ano].map((p, i) => (
                <article key={`${p.titulo}-${i}`} className={styles.entry}>
                  <span className={styles.entryBadge}>{badgeLabel[p.artista]}</span>
                  <h3 className={styles.entryTitle}>{p.titulo}</h3>
                  {p.descricao && <p className={styles.entryDesc}>{p.descricao}</p>}
                  {p.local && (
                    <p className={styles.entryLocal}>
                      <MapPin size={11} aria-hidden="true" />
                      {p.local}
                    </p>
                  )}
                  {p.link && (
                    <a
                      href={p.link}
                      className={styles.entryLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver mais sobre ${p.titulo}`}
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
