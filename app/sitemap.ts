import type { MetadataRoute } from 'next';
import {getSiteData} from '@/lib/content';
import { siteOrigin } from '@/lib/site';
export default async function sitemap():Promise<MetadataRoute.Sitemap>{const{items}=await getSiteData();const urls=['/world-aids-day-2027','/','/about','/services','/gallery','/news','/videos','/social-media','/donate','/volunteer','/contact','/reviews','/privacy','/terms',...items.filter(i=>['services','news'].includes(i.module)).map(i=>`/${i.module}/${i.slug}`)];return [...new Set(urls)].map(url=>({url:new URL(url,siteOrigin).href,changeFrequency:'weekly',priority:url==='/'?1:0.7}));}
