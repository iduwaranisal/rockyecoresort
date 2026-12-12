import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'rocky_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

/** No built-in fallbacks: without these environment variables nobody can sign in. */
function getSecret(): string {
  const secret = process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD;
  if (!secret) throw new Error('SESSION_SECRET environment variable is not set.');
  return secret;
}

function getAdminCredentials(): { username: string; password: string } | null {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  return username && password ? { username, password } : null;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function signHmac(payload: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(getSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(payload));
  return toBase64Url(new Uint8Array(sig));
}

function timingSafeEqualStr(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export interface AdminSessionPayload {
  sub: string;
  exp: number;
}

export async function createAdminSessionToken(username: string): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const body = toBase64Url(new TextEncoder().encode(JSON.stringify({ sub: username, exp })));
  const sig = await signHmac(body);
  return `${body}.${sig}`;
}

export async function verifyAdminSessionToken(token: string | undefined): Promise<AdminSessionPayload | null> {
  if (!token || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  try {
    const expectedSig = await signHmac(body);
    if (!timingSafeEqualStr(sig, expectedSig)) return null;
    const decoded = JSON.parse(new TextDecoder().decode(fromBase64Url(body))) as AdminSessionPayload;
    if (!decoded.sub || typeof decoded.exp !== 'number') return null;
    if (decoded.exp < Math.floor(Date.now() / 1000)) return null;
    return decoded;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

export function verifyCredentials(username: string, password: string): boolean {
  const expected = getAdminCredentials();
  if (!expected) return false;
  return timingSafeEqualStr(username.trim(), expected.username) && timingSafeEqualStr(password, expected.password);
}
