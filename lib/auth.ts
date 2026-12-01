import { createHmac, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';

const SECRET = process.env.ADMIN_SECRET ?? 'dev-secret-change-me';
const COOKIE = 'admin_session';
const MAX_AGE = 60 * 60 * 8; // 8 horas

function sign(value: string): string {
  const hmac = createHmac('sha256', SECRET);
  hmac.update(value);
  return `${value}.${hmac.digest('hex')}`;
}

function verify(signed: string): string | null {
  const lastDot = signed.lastIndexOf('.');
  if (lastDot === -1) return null;
  const value = signed.slice(0, lastDot);
  const expected = sign(value);
  try {
    const a = Buffer.from(signed);
    const b = Buffer.from(expected);
    if (a.length !== b.length) return null;
    if (!timingSafeEqual(a, b)) return null;
    return value;
  } catch {
    return null;
  }
}

export function createSessionToken(): string {
  return sign(`admin.${Date.now()}`);
}

export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (!token) return false;
  return verify(token) !== null;
}

export function checkPassword(input: string): boolean {
  const password = process.env.ADMIN_PASSWORD ?? '';
  if (!password) return false;
  try {
    const a = Buffer.from(input);
    const b = Buffer.from(password);
    if (a.length !== b.length) return false;
    return timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export { COOKIE, MAX_AGE };
