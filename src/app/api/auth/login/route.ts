import { NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, createAdminSessionToken, verifyCredentials } from '@/lib/auth';
import { isRateLimited } from '@/lib/rate-limit';

export async function POST(request: Request) {
  if (isRateLimited(request, 'login', 8, 10 * 60_000)) {
    return NextResponse.json({ error: 'Too many attempts. Please wait ten minutes and try again.' }, { status: 429 });
  }

  try {
    const body = (await request.json()) as { username?: string; password?: string };
    const username = typeof body.username === 'string' ? body.username : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!verifyCredentials(username, password)) {
      return NextResponse.json({ error: 'Invalid username or password.' }, { status: 401 });
    }

    const token = await createAdminSessionToken(username.trim());
    const res = NextResponse.json({ ok: true, username: username.trim() });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}
