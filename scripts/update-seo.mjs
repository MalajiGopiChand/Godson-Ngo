import { createClient } from '@supabase/supabase-js';
import { readFile, writeFile } from 'node:fs/promises';

const presets = JSON.parse(await readFile(new URL('../lib/seo-defaults.json', import.meta.url), 'utf8'));
const seedPath = new URL('../lib/seed.json', import.meta.url);
const seed = JSON.parse(await readFile(seedPath, 'utf8'));
const changes = [
  ['settings', 'website', ''], ['pages', 'home', ''], ['pages', 'about', 'about'], ['pages', 'contact', 'contact'],
  ['services', 'childrens-home', 'services/childrens-home'],
  ['services', 'adarana-old-age-home', 'services/adarana-old-age-home'],
  ['services', 'community-health-camps', 'services/community-health-camps'],
];
if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SECRET_KEY) throw new Error('Private local Supabase setup is required.');
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
for (const [module, slug, route] of changes) {
  const seo = { seo_title: presets[route].title, seo_description: presets[route].description };
  const { data: row, error } = await db.from('content_items').select('id,payload,published_data,updated_at').eq('module', module).eq('slug', slug).single();
  if (error) throw error;
  // Preserve each snapshot separately: publishing SEO must not publish unrelated drafts.
  const { data: updated, error: updateError } = await db.from('content_items').update({
    payload: { ...row.payload, ...seo },
    published_data: row.published_data ? { ...row.published_data, ...seo } : null,
  }).eq('id', row.id).eq('updated_at', row.updated_at).select('id');
  if (updateError) throw updateError;
  if (updated.length !== 1) throw new Error(`Content changed while updating ${module}/${slug}; retry after reviewing edits.`);
  const initial = seed.find(item => item.module === module && item.slug === slug);
  if (initial) Object.assign(initial.data, seo);
  const { data: published, error: readError } = await db.from('published_content').select('data').eq('id', row.id).maybeSingle();
  if (readError || (row.published_data && published?.data.seo_title !== seo.seo_title)) throw new Error(`Published SEO verification failed for ${module}/${slug}.`);
}
await writeFile(seedPath, `${JSON.stringify(seed, null, 2)}\n`);
console.log('Updated and verified seven CMS SEO records; unrelated drafts preserved.');
