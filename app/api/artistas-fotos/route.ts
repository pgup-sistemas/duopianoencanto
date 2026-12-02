import { NextResponse } from 'next/server';
import { getFile } from '@/lib/github';

const FOTOS_PATH = 'content/artistas-fotos.json';

export async function GET() {
  const file = await getFile(FOTOS_PATH);
  if (!file) return NextResponse.json({ 'livia-lavorente': '', 'edilson-schultz': '' });
  try {
    return NextResponse.json(JSON.parse(file.content));
  } catch {
    return NextResponse.json({ 'livia-lavorente': '', 'edilson-schultz': '' });
  }
}
