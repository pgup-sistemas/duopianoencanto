import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, User, ExternalLink } from 'lucide-react';
import { siteConfig } from '@/data/site';
import styles from '@/components/ui/ArtistaPage.module.css';

export const metadata: Metadata = {
  title: 'Edilson Schultz | Pianista',
  description:
    'Pianista e professor na UNIR, Mestre em Educação Musical pela UFBA, formado pela EMES/FAMES. Compositor coral e recitalista com vasta trajetória em Porto Velho. Integra o Duo PianoEncanto.',
};

const formacao = [
  'Graduação em Piano — Escola de Música do Espírito Santo (EMES/FAMES), 2001',
  'Mestrado em Educação Musical — Universidade Federal da Bahia (UFBA)',
  'Especialização em Metodologia do Ensino Superior — UNIR',
  'Especialização em Artes e Educação Física — UFGR',
];

const atuacao = [
  'Professor de Piano — Universidade Federal de Rondônia (UNIR)',
  'Compositor e arranjador coral — Coral Jovem da IASD Central de Porto Velho',
  'Pianista da Camerata UNIR',
  'Músico integrante do Duo PianoEncanto',
];

const recitais = [
  'Recital Erudito — VIII Festival UNIR Arte e Cultura (Camerata UNIR)',
  'Terça Erudita — V Festival UNIR Arte e Cultura',
  'Recital Anual 2022, Porto Velho',
  'Recital de Natal — Hospital do Amor, Porto Velho',
  'Concerto em Congresso de Música',
  'Concerto Sesc Partituras, Porto Velho (2023) — Duo PianoEncanto',
  'Encanto de Natal — edições 2024 e 2025',
  'Duo Piano EnCanto Convida — Stabat Mater, 1ª Edição (2024)',
];

const especializacoes = ['Piano erudito', 'Camerata UNIR', 'Composição coral', 'Arranjo', 'Docência musical', 'Educação musical'];

const contactHref = siteConfig.whatsapp
  ? `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`
  : siteConfig.whatsappFallback;

export default function EdilsonSchultzPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.photoWrap} aria-label="Foto de Edilson Schultz">
            <User size={80} className={styles.photoPlaceholderIcon} aria-hidden="true" />
            {/* Substituir por <Image> quando a foto real estiver disponível */}
          </div>

          <div className={styles.heroText}>
            <Link href="/#artistas" className={styles.backLink}>
              <ArrowLeft size={12} aria-hidden="true" />
              Artistas
            </Link>
            <span className={styles.eyebrow}>Pianista</span>
            <h1 className={styles.name}>Edilson Schultz</h1>
            <div className={styles.divider} />
            <p className={styles.bio}>
              Pianista, compositor e professor radicado em Porto Velho, Rondônia.
              Graduado pela EMES/FAMES e Mestre em Educação Musical pela UFBA,
              atua como professor na Universidade Federal de Rondônia (UNIR),
              onde fundou e dirige a Camerata UNIR — grupo de câmara formado por
              alunos da universidade que se apresenta em concertos e festivais,
              incluindo colaborações com o Duo PianoEncanto. É também compositor
              e arranjador do Coral Jovem da IASD Central de Porto Velho.
            </p>
            <a href={contactHref} className={styles.heroCta} target="_blank" rel="noopener noreferrer">
              Solicitar Orçamento
            </a>
          </div>
        </div>
      </section>

      <div className={styles.body}>
        <main className={styles.main}>
          {/* Formação */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Formação Acadêmica</h2>
            <ul className={styles.list}>
              {formacao.map((item) => (
                <li key={item} className={styles.listItem}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Atuação */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Atuação Profissional</h2>
            <ul className={styles.list}>
              {atuacao.map((item) => (
                <li key={item} className={styles.listItem}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Recitais */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Recitais e Concertos</h2>
            <ul className={styles.list}>
              {recitais.map((item) => (
                <li key={item} className={styles.listItem}>{item}</li>
              ))}
            </ul>
          </div>
        </main>

        <aside className={styles.aside}>
          {/* Especializações */}
          <div className={styles.asideCard}>
            <p className={styles.asideTitle}>Especializações</p>
            <div>
              {especializacoes.map((e) => (
                <span key={e} className={styles.tag}>{e}</span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className={styles.asideCard}>
            <p className={styles.asideTitle}>Links</p>
            <a
              href={siteConfig.social.youtube}
              className={styles.socialLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Canal YouTube — Recitais
            </a>
            <a
              href="https://www.escavador.com/sobre/5713060/edilson-schultz"
              className={styles.socialLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Perfil Escavador
            </a>
            <a
              href={siteConfig.social.instagram}
              className={styles.socialLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Instagram do Duo
            </a>
            <a
              href={contactHref}
              className={styles.socialLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Contato / WhatsApp
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
