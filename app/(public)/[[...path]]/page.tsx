import { notFound, redirect } from 'next/navigation';
import PublicSite from '@/components/public-site';
import { getSiteData } from '@/lib/content';
import { value } from '@/lib/types';
export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ path?: string[] }> };
export async function generateMetadata({ params }: Props) {
  const { path = [] } = await params; const { items } = await getSiteData(); const settings = items.find(i => i.module === 'settings')?.data; const item = items.find(i => i.slug === (path[1] || path[0] || 'home'));
  return { title: path.length ? `${value(item?.data, 'title', path[0].replaceAll('-', ' '))} | Godson` : value(settings, 'seo_title', 'Godson Social Service Society'), description: value(item?.data, 'description', value(settings, 'seo_description')) };
}
export default async function Page({ params }: Props) {
  const { path = [] } = await params; if (['adarana-old-age-home', 'childrens-home'].includes(path[0])) redirect(`/services/${path[0]}`);
  const supported = ['about', 'services', 'gallery', 'news', 'videos', 'social-media', 'donate', 'volunteer', 'contact', 'privacy', 'reviews', 'terms'];
  if (path.length && !supported.includes(path[0]) || path.length > 2 || path.length === 2 && !['services', 'news'].includes(path[0])) notFound();
  const { items } = await getSiteData(); if (path.length === 2 && !items.some(i => i.module === path[0] && i.slug === path[1])) notFound();
  return <PublicSite items={items} path={path} />;
}
