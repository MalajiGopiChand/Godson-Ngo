import { createClient } from '@supabase/supabase-js';
import { readFile } from 'node:fs/promises';
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const seed = JSON.parse(await readFile(new URL('../lib/seed.json', import.meta.url), 'utf8'));
const { data: existing, error: checkError } = await db.from('content_items').select('module,slug');
if (checkError) { console.error('Cannot seed content. Apply supabase/migrations/001_godson_cms.sql first:', checkError.message); process.exit(1); }
const known = new Set(existing.map(x => `${x.module}/${x.slug}`));
const fresh = seed.filter(x => !known.has(`${x.module}/${x.slug}`)).map(({ data, ...item }) => ({ ...item, payload: data, published_data: data }));
if (fresh.length) { const { error } = await db.from('content_items').insert(fresh); if (error) throw new Error(error.message); }
console.log(`Content ready. Added ${fresh.length} items; existing edits were preserved.`);
