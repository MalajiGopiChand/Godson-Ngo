import { createClient } from '@supabase/supabase-js';

// Public content uses the publishable key and the database's access policies.
// Administrator sessions continue to use the cookie-aware Supabase SSR helpers.
export function createDbClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error('Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.');
  }

  return createClient(url, key, {
    auth: { persistSession: false },
    global: {
      fetch: (input, init) => fetch(input, {
        ...init,
        signal: AbortSignal.timeout(5000),
        cache: 'no-store',
      }),
    },
  });
}

export async function getPublishedContent() {
  const { data, error } = await createDbClient()
    .from('published_content')
    .select('*')
    .order('position');
  if (error) throw error;
  return data;
}
