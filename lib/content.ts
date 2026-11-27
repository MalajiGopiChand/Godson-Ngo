import { createClient as sdkClient } from '@supabase/supabase-js';
import seed from './seed.json';
import type { ContentItem, SiteData } from './types';
export async function getSiteData(): Promise<SiteData> {
  try {
    const supabase = sdkClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
      auth: { persistSession: false }, global: { fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(5000), cache: 'no-store' }) },
    });
    const { data, error } = await supabase.from('published_content').select('*').order('position');
    if (error) throw error;
    return { items: data as ContentItem[], connected: true };
  } catch {
    return { items: seed.map((item, i) => ({ ...item, id: `initial-${i}` })) as ContentItem[], connected: false };
  }
}
