import { NextResponse } from 'next/server';
import { getAdminSession, type AdminSessionPayload } from './auth';

export async function requireAdmin(): Promise<{ session: AdminSessionPayload } | { response: NextResponse }> {
  const session = await getAdminSession();
  if (!session) {
    return { response: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) };
  }
  return { session };
}
