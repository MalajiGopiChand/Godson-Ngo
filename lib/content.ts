import { getPublishedContent } from '../db.js';
import { cache } from 'react';
import seed from './seed.json';
import type { ContentItem, SiteData } from './types';
export const getSiteData = cache(async function getSiteData(): Promise<SiteData> {
  try {
    const data = await getPublishedContent();
    return { items: data as ContentItem[], connected: true };
  } catch {
    return { items: seed.map((item, i) => ({ ...item, id: `initial-${i}` })) as ContentItem[], connected: false };
  }
});
