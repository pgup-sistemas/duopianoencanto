export interface FotoGaleria {
  src: string;
  alt: string;
  categoria?: string;
}

// Substituir pelos caminhos reais quando as fotos forem fornecidas.
// Colocar as imagens em public/images/galeria/
export const galeria: FotoGaleria[] = [
  { src: '/images/galeria/placeholder-1.jpg', alt: 'Duo PianoEncanto em apresentação', categoria: 'Concerto' },
  { src: '/images/galeria/placeholder-2.jpg', alt: 'Lívia Lavorente ao microfone', categoria: 'Recital' },
  { src: '/images/galeria/placeholder-3.jpg', alt: 'Edilson Schultz ao piano', categoria: 'Recital' },
  { src: '/images/galeria/placeholder-4.jpg', alt: 'Encanto de Natal', categoria: 'Evento' },
  { src: '/images/galeria/placeholder-5.jpg', alt: 'Casamento com música ao vivo', categoria: 'Casamento' },
  { src: '/images/galeria/placeholder-6.jpg', alt: 'Soprano no palco', categoria: 'Concerto' },
];
