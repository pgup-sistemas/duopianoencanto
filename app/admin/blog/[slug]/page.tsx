import PostEditor from '../PostEditor';

type Props = { params: Promise<{ slug: string }> };

export default async function EditPostPage({ params }: Props) {
  const { slug } = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'}/api/admin/posts/${slug}`,
    { cache: 'no-store', credentials: 'include' }
  );

  if (!res.ok) {
    return <div style={{ padding: '2rem', color: '#fff' }}>Post não encontrado.</div>;
  }

  const { content, sha } = await res.json();
  return <PostEditor initialSlug={slug} initialContent={content} sha={sha} />;
}
