import type { ContentItem } from './types';

export const aidsDayRoute = '/world-aids-day-2027';
export const aidsDayAlbum = 'world-aids-day-2026';
const media = '/media/world-aids-day';

const photographs = [
  ['community-support', 'Community members and the Godson team at the awareness programme'],
  ['kit-distribution', 'Distribution of support kits during the community programme'],
  ['community-together', 'A shared moment of community care and solidarity'],
  ['community-support-group', 'The community gathering with support kits'],
  ['care-in-action', 'Godson volunteers sharing practical support'],
  ['support-kit-presentation', 'A support kit presentation at the awareness programme'],
  ['outreach-gathering', 'Volunteers and community members coming together'],
  ['awareness-conversation', 'A community conversation beside the World AIDS Day banner'],
];

const reports = [
  { slug: 'prajakanksha', publisher: 'Prajakanksha', title: 'Community awareness and practical support on World AIDS Day', headline: 'ఎయిడ్స్ వ్యాధి పట్ల అప్రమత్తత అవసరం', date: '2026-12-02', page: '' },
  { slug: 'eenadu', publisher: 'Eenadu', title: 'Working together for an AIDS-free society', headline: 'ఎయిడ్స్ రహిత సమాజాన్ని నిర్మిద్దాం', date: '2026-12-02', page: 'Andhra Pradesh · Eluru edition' },
  { slug: 'prajabhoomi', publisher: 'Prajabhoomi', title: 'A healthier community begins with HIV awareness', headline: 'ఎయిడ్స్‌పై అవగాహనతోనే ఆరోగ్యకర సమాజం', date: '2026-12-02', page: 'Eluru edition · Page 5' },
  { slug: 'telugu-press', publisher: 'Telugu press', title: 'Local press highlights Godson’s awareness programme', headline: 'ఎయిడ్స్ వ్యాధి పట్ల అప్రమత్తత అవసరం', date: '', page: '' },
];

// Supplied archive material is dated 2026; it does not document the 2027 programme.
export const worldAidsDayContent: ContentItem[] = [
  { id: 'aids-day-album', module: 'albums', slug: aidsDayAlbum, position: -1, data: { title: 'World AIDS Day · 2026 archive' } },
  ...photographs.map(([slug, title], index): ContentItem => ({
    id: `aids-day-photo-${index + 1}`, module: 'gallery', slug: `aids-day-${slug}`, position: -20 + index,
    data: { title, alt: `${title}. Photograph from Godson’s 2026 World AIDS Day archive.`, image: `${media}/${slug}.jpeg`, category: 'World AIDS Day', album: aidsDayAlbum, featured: false },
  })),
  ...reports.map((report, index): ContentItem => ({
    id: `aids-day-press-${report.slug}`, module: 'news', slug: `world-aids-day-${report.slug}-2026`, position: -10 + index,
    data: {
      title: report.title, original_title: report.headline, newspaper: report.publisher, date: report.date, page: report.page,
      description: 'Telugu press coverage of Godson Social Service Society’s World AIDS Day awareness and community support programme in Pothavarappadu.',
      body: 'This supplied Telugu newspaper clipping reports on Godson Social Service Society’s World AIDS Day programme in Pothavarappadu, Agiripalli Mandal. The coverage describes community awareness, the importance of informed health decisions and the distribution of nutritional support kits. The reports describe support reaching around 100 people, with kits valued at approximately ₹70,000. These figures are attributed to the newspaper coverage. The archive reflects Godson’s commitment to awareness, dignity and practical community care.',
      category: 'World AIDS Day', image: `${media}/${report.slug}.jpeg`, clipping: `${media}/${report.slug}.jpeg`, featured: index === 0,
      source_note: report.date ? `Summary based on the supplied ${report.publisher} clipping dated 2 December 2026, covering the 2026 World AIDS Day programme. This is archive coverage, separate from the programme planned for 1 December 2027.` : 'Summary based on the supplied Telugu newspaper clipping. Its publication name and date are not visible in the supplied crop. It accompanies the 2026 programme archive and is separate from the programme planned for 1 December 2027.',
    },
  })),
];

// Keep additions visible with either live CMS content or the local fallback.
// A matching CMS record takes precedence so published editorial changes are respected.
export function withWorldAidsDayContent(items: ContentItem[]): ContentItem[] {
  const known = new Set(items.map(item => `${item.module}/${item.slug}`));
  return [...worldAidsDayContent.filter(item => !known.has(`${item.module}/${item.slug}`)), ...items];
}
