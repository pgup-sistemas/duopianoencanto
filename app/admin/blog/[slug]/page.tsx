import { getFile } from '@/lib/github';
import PostEditor from '../PostEditor';

type Props = { params: Promise<{ slug: string }> };

export default async function EditPostPage({ params }: Props) {
  const { slug } = await params;

  const file = await getFile(`content/posts/${slug}.md`);

  if (!file) {
    return <div style={{ padding: '2rem', color: '#fff' }}>Post não encontrado.</div>;
  }

  return <PostEditor initialSlug={slug} initialContent={file.content} sha={file.sha} />;
}
