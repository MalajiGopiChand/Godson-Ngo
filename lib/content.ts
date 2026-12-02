import { getPublishedContent } from '../db.js';
import { cache } from 'react';
import seed from './seed.json';
import type { ContentItem, SiteData } from './types';
import { withWorldAidsDayContent } from './world-aids-day';
export const getSiteData = cache(async function getSiteData(): Promise<SiteData> {
  try {
    const data = await getPublishedContent();
    return { items: withWorldAidsDayContent(data as ContentItem[]), connected: true };
  } catch {
    return { items: withWorldAidsDayContent(seed.map((item, i) => ({ ...item, id: `initial-${i}` })) as ContentItem[]), connected: false };
  }
});
