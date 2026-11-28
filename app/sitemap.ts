import type { MetadataRoute } from 'next';
import {getSiteData} from '@/lib/content';
export default async function sitemap():Promise<MetadataRoute.Sitemap>{const{items}=await getSiteData();const origin=process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:5173';const urls=['','/about','/services','/gallery','/news','/videos','/social-media','/donate','/volunteer','/contact','/reviews','/privacy','/terms',...items.filter(i=>['services','news'].includes(i.module)).map(i=>`/${i.module}/${i.slug}`)];return urls.map(url=>({url:origin+url,changeFrequency:'weekly',priority:url?0.7:1}));}
