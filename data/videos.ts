export interface Video {
  youtubeId: string;
  titulo: string;
  descricao?: string;
  ano?: number;
}

// IDs do YouTube extraídos das URLs do canal @edilsonsz1 e do perfil do duo.
// Adicionar mais IDs conforme o cliente fornecer ou forem encontrados no canal.
export const videos: Video[] = [
  {
    youtubeId: 'placeholder-1',
    titulo: 'Encanto de Natal — 4ª Edição',
    descricao: 'Apresentação completa do espetáculo Encanto de Natal.',
    ano: 2025,
  },
  {
    youtubeId: 'placeholder-2',
    titulo: 'Duo Piano EnCanto Convida — Stabat Mater',
    descricao: '1ª edição do concerto especial com obras do repertório sacro.',
    ano: 2024,
  },
  {
    youtubeId: 'placeholder-3',
    titulo: 'Recital Erudito — UNIR Arte e Cultura',
    descricao: 'Apresentação da Camerata UNIR no VIII Festival de Arte e Cultura.',
    ano: 2023,
  },
];
