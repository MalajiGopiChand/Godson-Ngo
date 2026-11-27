export type ContentData = Record<string, string | number | boolean | string[] | undefined>;
export type ContentItem = { id: string; module: string; slug: string; data: ContentData; position: number };
export type AdminItem = { id: string; module: string; slug: string; payload: ContentData; published_data: ContentData | null; position: number; updated_at: string };
export type SiteData = { items: ContentItem[]; connected: boolean };
export const value = (data: ContentData | undefined, key: string, fallback = '') => String(data?.[key] ?? fallback);
