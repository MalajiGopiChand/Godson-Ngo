import { notFound, permanentRedirect } from 'next/navigation';
import PublicSite from '@/components/public-site';
import { getSiteData } from '@/lib/content';
import { publicMetadata } from '@/lib/seo';
export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ path?: string[] }> };
export async function generateMetadata({ params }: Props) {
  const { path = [] } = await params;
  const { items } = await getSiteData();
  return publicMetadata(path, items);
}
export default async function Page({ params }: Props) {
  const { path = [] } = await params; if (path.length === 1 && ['adarana-old-age-home', 'childrens-home'].includes(path[0])) permanentRedirect(`/services/${path[0]}`);
  const supported = ['about', 'services', 'gallery', 'news', 'videos', 'social-media', 'donate', 'volunteer', 'contact', 'privacy', 'reviews', 'terms', 'world-aids-day-2027'];
  if (path.length && !supported.includes(path[0]) || path.length > 2 || path.length === 2 && !['services', 'news'].includes(path[0])) notFound();
  const { items } = await getSiteData(); if (path.length === 2 && !items.some(i => i.module === path[0] && i.slug === path[1])) notFound();
  return <PublicSite items={items} path={path} />;
}
