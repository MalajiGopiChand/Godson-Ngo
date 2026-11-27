import { createClient } from '@/utils/supabase/server';
export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  if (path.some(p => !/^[\w.-]+$/.test(p) || p === '..')) return new Response('Invalid media path', { status: 400 });
  const supabase = await createClient();
  const { data, error } = await supabase.storage.from('godson-media').createSignedUrl(path.join('/'), 60);
  if (error || !data) return new Response('Media unavailable', { status: 404 });
  return new Response(null, { status: 307, headers: { Location: data.signedUrl, 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' } });
}
