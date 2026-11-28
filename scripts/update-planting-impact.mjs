import { createClient } from '@supabase/supabase-js';
import { readFile } from 'node:fs/promises';

if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SECRET_KEY) throw new Error('Local Supabase configuration is required.');
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const seed = JSON.parse(await readFile(new URL('../lib/seed.json', import.meta.url), 'utf8'));
for (const [module, slug, priorSlug] of [['statistics', 'plants-planted', 'planting-target'], ['services', 'a-greener-community', 'a-greener-community']]) {
  const desired = seed.find(item => item.module === module && item.slug === slug);
  const { data: rows, error } = await db.from('content_items').select('id,slug,payload,published_data').eq('module', module).in('slug', [...new Set([slug, priorSlug])]);
  if (error) throw error;
  if (rows.length !== 1) throw new Error(`Expected one ${module}/${slug} record.`);
  const row = rows[0];
  const change = module === 'statistics' ? desired.data : { body: desired.data.body };
  const { error: updateError } = await db.from('content_items').update({ slug, payload: { ...row.payload, ...change }, published_data: row.published_data ? { ...row.published_data, ...change } : null }).eq('id', row.id);
  if (updateError) throw updateError;
}
const { data, error } = await db.from('published_content').select('slug,data').eq('module', 'statistics').eq('slug', 'plants-planted').single();
if (error || data.data.is_target !== false || data.data.number !== 12000) throw new Error('Published planting update could not be verified.');
console.log('Published: 12K+ plants planted. Environmental service wording updated.');
