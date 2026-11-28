import type { Metadata } from 'next';
import defaults from './seo-defaults.json';
import { siteOrigin } from './site';
import { value, type ContentItem } from './types';

export function publicMetadata(path: string[], items: ContentItem[]): Metadata {
  const key = path.join('/');
  const preset = defaults[key as keyof typeof defaults];
  const settings = items.find(item => item.module === 'settings' && item.slug === 'website')?.data;
  const item = path.length === 2
    ? items.find(item => item.module === path[0] && item.slug === path[1])
    : items.find(item => item.module === 'pages' && item.slug === (path[0] || 'home'));
  const title = (!path.length ? value(settings, 'seo_title') : value(item?.data, 'seo_title'))
    || preset?.title || `${value(item?.data, 'title', 'Community Services')} | Godson`;
  const description = (!path.length ? value(settings, 'seo_description') : value(item?.data, 'seo_description'))
    || preset?.description || value(item?.data, 'description', defaults[''].description);
  const url = new URL(key ? `/${key}` : '/', siteOrigin).href;
  const image = new URL('/media/godson-logo.jpeg', siteOrigin).href;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'Godson Social Service Society', locale: 'en_IN', type: path[0] === 'news' && path.length === 2 ? 'article' : 'website', images: [{ url: image, alt: 'Godson Social Service Society logo' }] },
    twitter: { card: 'summary', title, description, images: [image] },
  };
}
