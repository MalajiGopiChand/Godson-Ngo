import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/admin';
import { modules } from '@/lib/modules';
import ContentManager from '@/components/content-manager';
export default async function Manage({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params; const config = modules.find(m => m.key === module); if (!config) notFound();
  const { supabase } = await requireAdmin(); let query = supabase.from('content_items').select('*').eq('module', config.module).order('position'); if (config.slug) query = query.eq('slug', config.slug);
  const { data, error } = await query; return <ContentManager key={module} config={config} initial={data || []} initialError={error?.message} />;
}
