import { createClient } from '@/utils/supabase/server';
export async function GET(request: Request) {
  const url = new URL(request.url); const code = url.searchParams.get('code'); const next = url.searchParams.get('next');
  if (code) { const supabase = await createClient(); const { error } = await supabase.auth.exchangeCodeForSession(code); if (!error) return Response.redirect(new URL(next === '/admin/reset-password' ? next : '/admin/dashboard', url.origin)); }
  return Response.redirect(new URL('/admin/login?error=recovery', url.origin));
}
