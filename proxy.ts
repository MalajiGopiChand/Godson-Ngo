import { NextRequest } from 'next/server';
import { updateSession } from './utils/supabase/middleware';
export const proxy = (request: NextRequest) => updateSession(request);
export const config = { matcher: ['/admin/:path*', '/auth/:path*'] };
