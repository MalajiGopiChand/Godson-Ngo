import { NextRequest, NextResponse } from 'next/server';
import { updateSession } from './utils/supabase/middleware';
import { isBlockedProbe } from './lib/security.mjs';
export const proxy = (request: NextRequest) => {
  const path = request.nextUrl.pathname;
  if (isBlockedProbe(path)) return new NextResponse('Forbidden', { status: 403, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
  if (path === '/admin' || path.startsWith('/admin/') || path === '/auth' || path.startsWith('/auth/')) return updateSession(request);
  return NextResponse.next();
};
export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
