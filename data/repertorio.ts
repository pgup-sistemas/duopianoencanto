export type CategoriaRepertorio =
  | 'sacro'
  | 'operistico'
  | 'romantico'
  | 'popular-erudito'
  | 'natalino';

export const categoriasLabel: Record<CategoriaRepertorio, string> = {
  sacro: 'Sacro',
  operistico: 'Operístico',
  romantico: 'Romântico',
  'popular-erudito': 'Popular Erudito',
  natalino: 'Natalino',
};

export interface Peca {
  titulo: string;
  compositor: string;
  categoria: CategoriaRepertorio;
  audioSrc?: string; // ex: '/audio/ave-maria-schubert.mp3'
  duracao?: string;  // ex: '4:12'
  nota?: string;     // observação opcional (ex: 'Versão em português')
}

export const repertorio: Peca[] = [
  // Sacro
  {
    titulo: 'Ave Maria',
    compositor: 'Franz Schubert',
    categoria: 'sacro',
    duracao: '4:00',
  },
  {
    titulo: 'Ave Maria',
    compositor: 'Charles Gounod / J.S. Bach',
    categoria: 'sacro',
    duracao: '3:30',
  },
  {
    titulo: 'Panis Angelicus',
    compositor: 'César Franck',
    categoria: 'sacro',
    duracao: '4:20',
  },
  {
    titulo: 'Pie Jesu',
    compositor: 'Gabriel Fauré',
    categoria: 'sacro',
    duracao: '3:45',
  },
  {
    titulo: 'Laudate Dominum',
    compositor: 'Wolfgang Amadeus Mozart',
    categoria: 'sacro',
    duracao: '4:10',
  },
  {
    titulo: 'O Holy Night (Cantique de Noël)',
    compositor: 'Adolphe Adam',
    categoria: 'sacro',
    duracao: '4:00',
  },
  {
    titulo: 'Stabat Mater — Inflammatus',
    compositor: 'Gioachino Rossini',
    categoria: 'sacro',
    duracao: '5:30',
    nota: 'Apresentado no Duo Piano EnCanto Convida (2024)',
  },

  // Operístico
  {
    titulo: 'O Mio Babbino Caro',
    compositor: 'Giacomo Puccini',
    categoria: 'operistico',
    duracao: '2:45',
    nota: 'de Gianni Schicchi',
  },
  {
    titulo: 'Caro Mio Ben',
    compositor: 'Tommaso Giordani',
    categoria: 'operistico',
    duracao: '3:00',
  },
  {
    titulo: 'Lascia ch\'io Pianga',
    compositor: 'Georg Friedrich Handel',
    categoria: 'operistico',
    duracao: '4:30',
    nota: 'de Rinaldo / Alcina',
  },
  {
    titulo: 'Summertime',
    compositor: 'George Gershwin',
    categoria: 'operistico',
    duracao: '3:20',
    nota: 'de Porgy and Bess',
  },
  {
    titulo: 'Vissi d\'Arte',
    compositor: 'Giacomo Puccini',
    categoria: 'operistico',
    duracao: '3:00',
    nota: 'de Tosca',
  },
  {
    titulo: 'Un Bel Dì Vedremo',
    compositor: 'Giacomo Puccini',
    categoria: 'operistico',
    duracao: '4:00',
    nota: 'de Madama Butterfly',
  },

  // Romântico / Câmara
  {
    titulo: 'Widmung (Dedicatória)',
    compositor: 'Robert Schumann',
    categoria: 'romantico',
    duracao: '2:30',
  },
  {
    titulo: 'Serenade',
    compositor: 'Franz Schubert',
    categoria: 'romantico',
    duracao: '3:30',
  },
  {
    titulo: 'Nel Cor Più Non Mi Sento',
    compositor: 'Giovanni Paisiello',
    categoria: 'romantico',
    duracao: '3:00',
  },
  {
    titulo: 'Ich Liebe Dich',
    compositor: 'Ludwig van Beethoven',
    categoria: 'romantico',
    duracao: '2:00',
  },
  {
    titulo: 'La Vie en Rose',
    compositor: 'Édith Piaf / arr. Edilson Schultz',
    categoria: 'romantico',
    duracao: '3:30',
    nota: 'Arranjo exclusivo para voz e piano',
  },

  // Popular Erudito
  {
    titulo: 'Time to Say Goodbye (Con Te Partirò)',
    compositor: 'Francesco Sartori',
    categoria: 'popular-erudito',
    duracao: '4:00',
  },
  {
    titulo: 'The Prayer',
    compositor: 'David Foster / Carole Bayer Sager',
    categoria: 'popular-erudito',
    duracao: '4:30',
  },
  {
    titulo: 'Hallelujah',
    compositor: 'Leonard Cohen / arr. erudito',
    categoria: 'popular-erudito',
    duracao: '4:00',
  },
  {
    titulo: 'Memory',
    compositor: 'Andrew Lloyd Webber',
    categoria: 'popular-erudito',
    duracao: '3:45',
    nota: 'de Cats',
  },
  {
    titulo: 'Somewhere Over the Rainbow',
    compositor: 'Harold Arlen / arr. câmara',
    categoria: 'popular-erudito',
    duracao: '3:30',
  },

  // Natalino
  {
    titulo: 'Noite Feliz (Silent Night)',
    compositor: 'Franz Xaver Gruber',
    categoria: 'natalino',
    duracao: '3:00',
  },
  {
    titulo: 'O Come All Ye Faithful (Adeste Fideles)',
    compositor: 'John Francis Wade',
    categoria: 'natalino',
    duracao: '3:00',
  },
  {
    titulo: 'Ave Maria de Natal',
    compositor: 'Tradicional / arr. Edilson Schultz',
    categoria: 'natalino',
    duracao: '4:00',
    nota: 'Arranjo exclusivo',
  },
];
