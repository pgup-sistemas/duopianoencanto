import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/data/site';
import styles from './privacidade.module.css';

export const metadata: Metadata = {
  title: 'Política de Privacidade — Duo PianoEncanto',
  description: 'Política de privacidade e proteção de dados do Duo PianoEncanto, em conformidade com a LGPD.',
  openGraph: {
    title: 'Política de Privacidade — Duo PianoEncanto',
    description: 'Como tratamos os seus dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (LGPD).',
    url: `${siteConfig.url}/privacidade`,
  },
};

const ULTIMA_ATUALIZACAO = '30 de novembro de 2025';

export default function PrivacidadePage() {
  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true" />
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>Transparência & Dados</span>
          <h1 className={styles.titulo}>Política de Privacidade</h1>
          <p className={styles.sub}>
            Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD)
          </p>
        </div>
      </div>

      <div className={styles.inner}>
        <div className={styles.meta}>
          <span>Última atualização: <strong>{ULTIMA_ATUALIZACAO}</strong></span>
        </div>

        <div className={styles.content}>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>1. Quem somos</h2>
            <p>
              O <strong>Duo PianoEncanto</strong> é um grupo musical formado por Lívia Lavorente (soprano lírica)
              e Edilson Schultz (pianista), sediado em Porto Velho, Rondônia, Brasil. Este site,{' '}
              <strong>duopianoencanto.com.br</strong>, é operado pelo próprio duo para fins de divulgação
              artística e contato com clientes.
            </p>
            <p>
              Controlador dos dados: <strong>Duo PianoEncanto</strong><br />
              Contato: <a href={`mailto:${siteConfig.email}`} className={styles.link}>{siteConfig.email}</a>
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>2. Quais dados coletamos</h2>
            <p>Coletamos apenas os dados que você nos fornece voluntariamente ao entrar em contato conosco:</p>
            <ul className={styles.list}>
              <li><strong>Nome completo</strong> — para identificação e personalização do atendimento.</li>
              <li><strong>E-mail</strong> — para resposta às solicitações.</li>
              <li><strong>Telefone</strong> — opcional, para contato mais ágil.</li>
              <li><strong>Tipo de evento</strong> — para preparar uma proposta adequada.</li>
              <li><strong>Mensagem</strong> — descrição da sua solicitação.</li>
            </ul>
            <p>
              <strong>Não coletamos</strong> dados de pagamento, documentos de identificação, dados de saúde
              ou qualquer dado sensível conforme o art. 5º, II da LGPD.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>3. Para que usamos seus dados</h2>
            <p>Seus dados são utilizados exclusivamente para:</p>
            <ul className={styles.list}>
              <li>Responder à sua solicitação de orçamento ou informações;</li>
              <li>Personalizar a proposta artística para o seu evento;</li>
              <li>Manter comunicação relacionada à sua solicitação.</li>
            </ul>
            <p>
              Com base no art. 7º, V da LGPD (execução de contrato ou procedimentos preliminares a pedido
              do titular) e, quando aplicável, no legítimo interesse (art. 7º, IX).
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>4. Com quem compartilhamos</h2>
            <p>
              Seus dados <strong>não são vendidos, alugados ou cedidos</strong> a terceiros para fins comerciais.
              O compartilhamento é restrito a:
            </p>
            <ul className={styles.list}>
              <li>
                <strong>Provedores de infraestrutura:</strong> Vercel (hospedagem), Gmail/Google (envio de e-mails via SMTP),
                sujeitos às suas próprias políticas de privacidade e certificações de segurança.
              </li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>5. Por quanto tempo guardamos</h2>
            <p>
              Os dados de contato são armazenados pelo período necessário para o atendimento da solicitação
              e, caso um contrato seja firmado, pelo prazo legal aplicável (mínimo 5 anos conforme
              obrigações fiscais e contratuais). Após esse período, os dados são eliminados.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>6. Seus direitos (LGPD, art. 18)</h2>
            <p>Você tem direito a:</p>
            <ul className={styles.list}>
              <li><strong>Confirmação</strong> — saber se tratamos seus dados;</li>
              <li><strong>Acesso</strong> — obter uma cópia dos dados que possuímos sobre você;</li>
              <li><strong>Correção</strong> — solicitar a atualização de dados incompletos ou desatualizados;</li>
              <li><strong>Eliminação</strong> — pedir a exclusão dos seus dados;</li>
              <li><strong>Revogação do consentimento</strong> — quando o tratamento for baseado nele;</li>
              <li><strong>Oposição</strong> — se discordar de algum tratamento.</li>
            </ul>
            <p>
              Para exercer qualquer desses direitos, envie um e-mail para{' '}
              <a href={`mailto:${siteConfig.email}`} className={styles.link}>{siteConfig.email}</a>{' '}
              com o assunto "Direitos LGPD". Responderemos em até 15 dias.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>7. Cookies e rastreamento</h2>
            <p>
              Este site <strong>não utiliza cookies de rastreamento ou análise</strong>. Não integramos
              ferramentas de analytics de terceiros (Google Analytics, Facebook Pixel etc.) que coletem
              dados sobre sua navegação.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>8. Segurança</h2>
            <p>
              Adotamos medidas técnicas e organizacionais para proteger seus dados, incluindo:
              transmissão via HTTPS (TLS), acesso restrito às informações e uso de senhas de aplicativo
              para integração de e-mail (sem armazenar sua senha real).
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>9. Alterações nesta política</h2>
            <p>
              Podemos atualizar esta política periodicamente. A data de "última atualização" no topo
              indica quando houve a revisão mais recente. Recomendamos consultar esta página regularmente.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>10. Contato e reclamações</h2>
            <p>
              Para dúvidas, sugestões ou reclamações sobre o tratamento dos seus dados, entre em contato:
            </p>
            <ul className={styles.list}>
              <li>E-mail: <a href={`mailto:${siteConfig.email}`} className={styles.link}>{siteConfig.email}</a></li>
            </ul>
            <p>
              Caso não esteja satisfeito com nossa resposta, você pode apresentar reclamação à{' '}
              <strong>Autoridade Nacional de Proteção de Dados (ANPD)</strong>:{' '}
              <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer" className={styles.link}>
                www.gov.br/anpd
              </a>.
            </p>
          </section>

        </div>

        <div className={styles.back}>
          <Link href="/" className={styles.backLink}>← Voltar ao site</Link>
        </div>
      </div>
    </main>
  );
}
