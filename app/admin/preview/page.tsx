import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/admin';
import PublicSite from '@/components/public-site';
import type { ContentItem } from '@/lib/types';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Draft Preview | Godson', robots: { index: false, follow: false } };
export default async function Preview({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { supabase } = await requireAdmin(); const { id } = await searchParams;
  const [{ data: item }, { data: published }] = await Promise.all([supabase.from('content_items').select('*').eq('id', id || '').maybeSingle(), supabase.from('published_content').select('*').order('position')]); if (!item) notFound();
  const items = [...(published || []).filter(x => x.id !== item.id), { id:item.id, module:item.module, slug:item.slug, data:item.payload, position:item.position }].sort((a,b) => a.position - b.position) as ContentItem[];
  const path = item.module === 'pages' ? item.slug === 'home' ? [] : [item.slug] : item.module === 'services' || item.module === 'news' ? [item.module,item.slug] : item.module === 'leadership' ? ['about'] : ['gallery','albums'].includes(item.module) ? ['gallery'] : item.module === 'social' ? ['social-media'] : item.module === 'videos' ? ['videos'] : [];
  return <><div className="preview-banner">PRIVATE DRAFT PREVIEW · Changes are visible only to administrators.</div><PublicSite items={items} path={path} /></>;
}
