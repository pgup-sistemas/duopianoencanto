import { NextResponse } from 'next/server';
import { getFile } from '@/lib/github';

type Params = { params: Promise<{ secao: string }> };

const SECOES_PERMITIDAS = ['repertorio', 'galeria', 'videos'];

export async function GET(_req: Request, { params }: Params) {
  const { secao } = await params;
  if (!SECOES_PERMITIDAS.includes(secao)) return NextResponse.json(null, { status: 400 });

  const file = await getFile(`content/${secao}.json`);
  if (!file) return NextResponse.json(null);
  try {
    return NextResponse.json(JSON.parse(file.content));
  } catch {
    return NextResponse.json(null);
  }
}
