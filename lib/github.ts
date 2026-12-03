const REPO = process.env.GITHUB_REPO ?? 'pgup-sistemas/duopianoencanto';
const BRANCH = process.env.GITHUB_BRANCH ?? 'main';
const TOKEN = process.env.GITHUB_TOKEN ?? '';

const BASE = 'https://api.github.com';

function headers() {
  const h: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'Content-Type': 'application/json',
  };
  if (TOKEN) h.Authorization = `Bearer ${TOKEN}`;
  return h;
}

export interface GithubFile {
  name: string;
  path: string;
  sha: string;
  content?: string; // base64 when fetched individually
}

export async function listFiles(dir: string): Promise<GithubFile[]> {
  const res = await fetch(
    `${BASE}/repos/${REPO}/contents/${dir}?ref=${BRANCH}`,
    { headers: headers(), cache: 'no-store' }
  );
  if (!res.ok) return [];
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export async function getFile(path: string): Promise<{ content: string; sha: string } | null> {
  const res = await fetch(
    `${BASE}/repos/${REPO}/contents/${path}?ref=${BRANCH}`,
    { headers: headers(), cache: 'no-store' }
  );
  if (!res.ok) return null;
  const data = await res.json();
  return {
    sha: data.sha,
    content: Buffer.from(data.content, 'base64').toString('utf8'),
  };
}

export async function putFile(
  path: string,
  content: string,
  message: string,
  sha?: string
): Promise<boolean> {
  const body: Record<string, string> = {
    message,
    content: Buffer.from(content, 'utf8').toString('base64'),
    branch: BRANCH,
  };
  if (sha) body.sha = sha;

  const res = await fetch(`${BASE}/repos/${REPO}/contents/${path}`, {
    method: 'PUT',
    headers: headers(),
    body: JSON.stringify(body),
  });
  return res.ok;
}

export async function deleteFile(path: string, sha: string, message: string): Promise<boolean> {
  const res = await fetch(`${BASE}/repos/${REPO}/contents/${path}`, {
    method: 'DELETE',
    headers: headers(),
    body: JSON.stringify({ message, sha, branch: BRANCH }),
  });
  return res.ok;
}
