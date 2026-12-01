import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, User, ExternalLink } from 'lucide-react';
import { siteConfig } from '@/data/site';
import styles from '@/components/ui/ArtistaPage.module.css';

export const metadata: Metadata = {
  title: 'Lívia Lavorente | Soprano Lírica',
  description:
    'Soprano lírica formada pela UnB, com passagem pelo Madrigal de Brasília, Coral do Senado Federal e papéis em óperas de Handel, Menotti e Orff. Integra o Duo PianoEncanto em Porto Velho.',
};

const formacao = [
  'Graduação em Música — Universidade de Brasília (UnB)',
  'Pós-graduação em Educação Aplicada à Performance Musical — Universidade do Sul de Minas',
  'Especialização em Belting Contemporâneo — Studio Maestro Marconi Araújo, São Paulo',
  'Formação técnica em canto lírico e piano erudito (níveis 1–6)',
];

const corais = [
  'Madrigal de Brasília — soprano (Cantata dos Dez Povos)',
  'Coral da Universidade de Brasília',
  'Coro Feminino de Brasília',
  'Coro Lírico do Teatro Nacional Cláudio Santoro',
  'Coral do Senado Federal (assistente de regência — 9 anos)',
  'Coral Sol Maior — regente (Escola de Música Sol Maior, Porto Velho)',
];

const papeis = [
  { obra: 'The Medium', compositor: 'Gian Carlo Menotti' },
  { obra: 'Alcina', compositor: 'Georg Friedrich Handel' },
  { obra: 'Carmina Burana', compositor: 'Carl Orff' },
  { obra: 'Stabat Mater', compositor: '1ª Ed. Duo Piano EnCanto Convida, 2024' },
];

const apresentacoes = [
  'Recital Amazônico — Teatro Banzeiros, Porto Velho (jun/2025)',
  'Clássicos do Mundo (show filantrópico) — Teatro Palácio das Artes (nov/2024)',
  'Suíte Amazônida — Sesc Centro Cultural Gladstone Nogueira Frota (dez/2024)',
  'Espetáculo na Paróquia São João Bosco, Porto Velho (mar/2024)',
  'Concerto Sesc Partituras, Porto Velho (2023)',
  'Encanto de Natal — edições 2024 e 2025',
  'Encanto de Natal 5ª Edição — dezembro de 2026',
];

const especializacoes = ['Soprano lírica', 'Belting contemporâneo', 'Técnica vocal', 'Regência coral', 'Piano', 'Música sacra', 'Música de câmara'];

const contactHref = siteConfig.whatsapp
  ? `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`
  : siteConfig.whatsappFallback;

export default function LiviaLavorentePage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.photoWrap} aria-label="Foto de Lívia Lavorente">
            <User size={80} className={styles.photoPlaceholderIcon} aria-hidden="true" />
            {/* Substituir por <Image> quando a foto real estiver disponível */}
          </div>

          <div className={styles.heroText}>
            <Link href="/#artistas" className={styles.backLink}>
              <ArrowLeft size={12} aria-hidden="true" />
              Artistas
            </Link>
            <span className={styles.eyebrow}>Soprano Lírica</span>
            <h1 className={styles.name}>Lívia Lavorente</h1>
            <div className={styles.divider} />
            <p className={styles.bio}>
              Soprano, professora e regente radicada em Porto Velho, Rondônia.
              Formada pela Universidade de Brasília e especializada em belting
              contemporâneo pelo Studio Maestro Marconi Araújo em São Paulo.
              Com vasta trajetória em corais de prestígio e papéis líricos de
              Handel, Menotti e Orff, integra o Duo PianoEncanto ao lado do
              pianista Edilson Schultz.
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

          {/* Papéis líricos */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Papéis Líricos</h2>
            {papeis.map((p) => (
              <div key={p.obra} className={styles.roleCard}>
                <p className={styles.roleTitle}>{p.obra}</p>
                <p className={styles.roleComposer}>{p.compositor}</p>
              </div>
            ))}
          </div>

          {/* Corais e ensembles */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Corais e Ensembles</h2>
            <ul className={styles.list}>
              {corais.map((item) => (
                <li key={item} className={styles.listItem}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Apresentações */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Apresentações em Destaque</h2>
            <ul className={styles.list}>
              {apresentacoes.map((item) => (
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
              href="https://newsrondonia.com.br/newstv/2026/05/22/frequencia-criativa-livia-lavorente-destaca-trajetoria-na-musica-e-formacao-artistica/"
              className={styles.socialLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Entrevista Frequência Criativa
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
