import { visit } from 'unist-util-visit';
import type { Root, Paragraph, Html } from 'mdast';

// Converte linhas de embed no Markdown para HTML inline:
//   [youtube id="VIDEO_ID"]
//   [youtube id="VIDEO_ID" titulo="Nome opcional"]
//   [audio drive="FILE_ID"]
//   [audio drive="FILE_ID" titulo="Nome opcional"]

const YOUTUBE_RE = /^\[youtube\s+id="([^"]+)"(?:\s+titulo="([^"]*)")?\]$/;
const AUDIO_RE   = /^\[audio\s+drive="([^"]+)"(?:\s+titulo="([^"]*)")?\]$/;

function youtubeEmbed(id: string, titulo?: string): string {
  const label = titulo ? titulo : 'Vídeo';
  return `<div class="embed-youtube" aria-label="${label}">
  <iframe
    src="https://www.youtube.com/embed/${id}?rel=0&modestbranding=1"
    title="${label}"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen
    loading="lazy"
  ></iframe>
</div>`;
}

function audioEmbed(driveId: string, titulo?: string): string {
  const label = titulo ? titulo : 'Áudio';
  // Google Drive audio player embed URL
  const src = `https://drive.google.com/file/d/${driveId}/preview`;
  return `<div class="embed-audio" aria-label="${label}">
  <p class="embed-audio-label">${label}</p>
  <iframe
    src="${src}"
    title="${label}"
    allow="autoplay"
    loading="lazy"
  ></iframe>
</div>`;
}

export function remarkEmbeds() {
  return (tree: Root) => {
    visit(tree, 'paragraph', (node: Paragraph, index, parent) => {
      if (!parent || index === undefined) return;
      if (node.children.length !== 1) return;

      const child = node.children[0];
      if (child.type !== 'text') return;

      const text = child.value.trim();

      let html: string | null = null;

      const yt = text.match(YOUTUBE_RE);
      if (yt) html = youtubeEmbed(yt[1], yt[2]);

      const au = text.match(AUDIO_RE);
      if (au) html = audioEmbed(au[1], au[2]);

      if (html) {
        const htmlNode: Html = { type: 'html', value: html };
        (parent.children as unknown[])[index] = htmlNode;
      }
    });
  };
}
