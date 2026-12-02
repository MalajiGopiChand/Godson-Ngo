import { getSiteData } from '@/lib/content';
import { googleLink, normalizeGoogleReviews, reviewLinks } from '@/lib/google-reviews.mjs';
import { googleListing } from '@/lib/google-listing.mjs';

export const dynamic = 'force-dynamic';
const headers = { 'Cache-Control': 'no-store, max-age=0', 'X-Content-Type-Options': 'nosniff' };

export async function GET() {
  const { items } = await getSiteData();
  const settings = items.find(item => item.module === 'settings' && item.slug === 'website')?.data || {};
  const placeId = String(process.env.GOOGLE_PLACE_ID || settings.google_place_id || googleListing.placeId).trim();
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const links = reviewLinks(settings, placeId);
  if (!key || !/^[A-Za-z0-9_-]{10,200}$/.test(placeId)) {
    return Response.json({ status: 'not_configured', reviews: [], ...links }, { headers });
  }
  try {
    // A fixed origin and owner-configured ID prevent use as an arbitrary proxy.
    // Google review content is neither cached nor copied into our database.
    const response = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'id,displayName,rating,userRatingCount,reviews,googleMapsLinks,attributions' },
      cache: 'no-store', signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Google Places HTTP ${response.status}`);
    const feed = normalizeGoogleReviews(await response.json());
    return Response.json({ status: 'connected', ...feed,
      reviewsUrl: googleLink(feed.reviewsUrl) || links.reviewsUrl,
      writeReviewUrl: googleLink(feed.writeReviewUrl) || links.writeReviewUrl,
    }, { headers });
  } catch {
    // Never return API errors, credentials, or fabricated review data to visitors.
    return Response.json({ status: 'unavailable', reviews: [], ...links }, { headers });
  }
}
