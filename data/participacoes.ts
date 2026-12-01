export type Artista = "duo" | "livia" | "edilson";

export interface Participacao {
  titulo: string;
  descricao?: string;
  local?: string;
  ano: number;
  artista: Artista;
  link?: string;
}

export const participacoes: Participacao[] = [
  // Duo PianoEncanto
  {
    titulo: "Encanto de Natal — 5ª Edição",
    local: "Porto Velho, RO",
    ano: 2026,
    artista: "duo",
    link: "https://www.instagram.com/p/DgW05HvFsG5/",
  },
  {
    titulo: "Encanto de Natal — 4ª Edição",
    local: "Porto Velho, RO",
    ano: 2025,
    artista: "duo",
    link: "https://www.instagram.com/p/DRYEhozlDOn/",
  },
  {
    titulo: "Duo Piano EnCanto Convida — Stabat Mater (1ª Edição)",
    local: "Porto Velho, RO",
    ano: 2024,
    artista: "duo",
    link: "https://www.instagram.com/p/C4GyMsRvxoc/",
  },
  {
    titulo: "Encanto de Natal — 3ª Edição",
    local: "Porto Velho, RO",
    ano: 2024,
    artista: "duo",
    link: "https://www.instagram.com/p/C4ltV_LvJkh/",
  },
  {
    titulo: "Concerto Sesc Partituras",
    local: "Porto Velho, RO",
    ano: 2023,
    artista: "duo",
    link: "https://www.instagram.com/p/C0DPLBkMwcV/",
  },

  // Lívia Lavorente
  {
    titulo: "Recital Amazônico",
    descricao: "Obra para guitarra, quarteto de cordas e soprano. Entrada gratuita.",
    local: "Teatro Banzeiros, Porto Velho, RO",
    ano: 2025,
    artista: "livia",
  },
  {
    titulo: "Clássicos do Mundo",
    descricao: "Show filantrópico com tenor e barítono.",
    local: "Teatro Palácio das Artes, Porto Velho, RO",
    ano: 2024,
    artista: "livia",
  },
  {
    titulo: "Espetáculo na Paróquia São João Bosco",
    local: "Porto Velho, RO",
    ano: 2024,
    artista: "livia",
    link: "https://www.rondoniaovivo.com/noticia/cultura/2024/03/20/gratuito-paroquia-sao-joao-bosco-em-porto-velho-apresenta-espetaculo-musical-nesta-quinta.html",
  },
  {
    titulo: "Suíte Amazônida",
    descricao: "Obra camerística inédita. Com libras e audiodescrição.",
    local: "Sesc Centro Cultural Gladstone Nogueira Frota, Porto Velho, RO",
    ano: 2024,
    artista: "livia",
  },
  {
    titulo: "Carmina Burana (Carl Orff) — Soprano Solista",
    ano: 2023,
    artista: "livia",
  },
  {
    titulo: "Alcina (Georg Friedrich Handel) — Soprano Solista",
    ano: 2022,
    artista: "livia",
  },
  {
    titulo: "The Medium (Gian Carlo Menotti) — Soprano Solista",
    ano: 2021,
    artista: "livia",
  },
  {
    titulo: "Cantata dos Dez Povos — Madrigal de Brasília",
    artista: "livia",
    ano: 2018,
  },

  // Edilson Schultz
  {
    titulo: "Recital Erudito — VIII Festival UNIR Arte e Cultura",
    descricao: "Camerata UNIR, campus UNIR.",
    local: "Porto Velho, RO",
    ano: 2023,
    artista: "edilson",
    link: "https://rondoniaovivo.com/noticia/cultura/2023/11/29/unir-festival-de-arte-de-cultura-que-encerra-no-sabado02-oferece-cursos-e-oficinas.html",
  },
  {
    titulo: "Recital Anual",
    local: "Porto Velho, RO",
    ano: 2022,
    artista: "edilson",
  },
  {
    titulo: "Recital de Natal — Hospital do Amor",
    local: "Porto Velho, RO",
    ano: 2022,
    artista: "edilson",
  },
  {
    titulo: "Terça Erudita — V Festival UNIR Arte e Cultura",
    local: "Porto Velho, RO",
    ano: 2021,
    artista: "edilson",
  },
  {
    titulo: "Concerto em Congresso de Música",
    ano: 2020,
    artista: "edilson",
  },
];
