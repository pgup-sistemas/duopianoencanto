import type { Metadata } from 'next';
import ParticipacoesList from './ParticipacoesList';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Participações e Obras',
  description:
    'Histórico completo de concertos, recitais, espetáculos e obras interpretadas pelo Duo PianoEncanto, Lívia Lavorente e Edilson Schultz.',
};

export default function ParticipacoesPag() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Trajetória</span>
          <h1 className={styles.heading}>Participações e Obras</h1>
          <p className={styles.sub}>
            Concertos, recitais, espetáculos e obras interpretadas pelo duo e por cada artista.
          </p>
        </header>

        <ParticipacoesList />
      </div>
    </div>
  );
}
