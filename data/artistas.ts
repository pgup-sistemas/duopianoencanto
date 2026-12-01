export interface Artista {
  slug: string;
  nome: string;
  instrumento: string;
  titulo: string;
  bio: string;
  formacao: string[];
  especializacoes: string[];
  coraisEnsembles: string[];
  papeis: string[];
  foto: string;
}

export const artistas: Artista[] = [
  {
    slug: "livia-lavorente",
    nome: "Lívia Lavorente",
    instrumento: "Soprano",
    titulo: "Soprano Lírica",
    bio: "[BIO PENDENTE — solicitar à artista]",
    formacao: [
      "Graduação em Música — Universidade de Brasília (UnB)",
      "Pós-graduação em Educação Aplicada à Performance Musical — Universidade do Sul de Minas",
      "Especialização em Belting Contemporâneo — Studio Maestro Marconi Araújo, São Paulo",
      "Formação técnica em canto lírico e piano erudito (níveis 1–6)",
    ],
    especializacoes: [
      "Canto lírico",
      "Belting contemporâneo",
      "Técnica vocal",
      "Regência coral",
      "Piano",
    ],
    coraisEnsembles: [
      "Madrigal de Brasília",
      "Coral da Universidade de Brasília",
      "Coro Feminino de Brasília",
      "Coro Lírico do Teatro Nacional Cláudio Santoro",
      "Coral do Senado Federal (assistente de regência — 9 anos)",
      "Coral Sol Maior (regente — Escola de Música Sol Maior, Porto Velho)",
    ],
    papeis: [
      "Soprano solista — The Medium (Gian Carlo Menotti)",
      "Soprano solista — Alcina (Georg Friedrich Handel)",
      "Soprano solista — Carmina Burana (Carl Orff)",
      "Soprano solista — Stabat Mater (1ª Ed. Duo Piano EnCanto Convida, 2024)",
    ],
    foto: "/images/artistas/livia-lavorente.jpg",
  },
  {
    slug: "edilson-schultz",
    nome: "Edilson Schultz",
    instrumento: "Piano",
    titulo: "Pianista",
    bio: "[BIO PENDENTE — solicitar ao artista]",
    formacao: [
      "Graduação em Piano — Escola de Música do Espírito Santo (EMES/FAMES), 2001",
      "Mestrado em Educação Musical — Universidade Federal da Bahia (UFBA)",
      "Especialização em Metodologia do Ensino Superior — UNIR",
      "Especialização em Artes e Educação Física — UFGR",
    ],
    especializacoes: [
      "Piano erudito",
      "Composição coral",
      "Arranjo",
      "Música de câmara",
      "Docência musical",
    ],
    coraisEnsembles: [
      "Coral Jovem da IASD Central de Porto Velho (compositor/arranjador)",
      "Camerata UNIR",
    ],
    papeis: [],
    foto: "/images/artistas/edilson-schultz.jpg",
  },
];
