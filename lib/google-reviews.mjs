// Only Google Maps HTTPS links may be used for review actions.
export function googleLink(input) {
  try {
    const url = new URL(input);
    return url.protocol === 'https:' && !url.username && !url.password && (
      url.hostname === 'google.com' || url.hostname.endsWith('.google.com') ||
      url.hostname === 'maps.app.goo.gl' || url.hostname === 'g.page'
    ) ? url.href : '';
  } catch { return ''; }
}

function attributionLink(input) {
  try { const url = new URL(input); return url.protocol === 'https:' && !url.username && !url.password ? url.href : ''; }
  catch { return ''; }
}

export function reviewLinks(settings = {}, placeId = '') {
  const placeUrl = googleLink(settings.google_reviews_url) ||
    (placeId ? `https://www.google.com/maps/search/?api=1&query=Godson%20Social%20Service%20Society&query_place_id=${encodeURIComponent(placeId)}` : '');
  return {
    reviewsUrl: placeUrl,
    writeReviewUrl: googleLink(settings.google_write_review_url) ||
      (placeId ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}` : ''),
  };
}

export function normalizeGoogleReviews(place) {
  const reviews = (Array.isArray(place.reviews) ? place.reviews : []).flatMap(review => {
    if (!review.authorAttribution?.displayName || !Number.isFinite(review.rating) || review.rating < 1 || review.rating > 5) return [];
    return [{
      id: String(review.name || `${review.authorAttribution.displayName}-${review.publishTime}`),
      author: String(review.authorAttribution.displayName),
      authorUrl: googleLink(review.authorAttribution.uri),
      rating: review.rating,
      text: String(review.originalText?.text || review.text?.text || ''),
      language: String(review.originalText?.languageCode || review.text?.languageCode || ''),
      date: String(review.relativePublishTimeDescription || ''),
      url: googleLink(review.googleMapsUri),
    }];
  });
  return {
    businessName: String(place.displayName?.text || 'Godson Social Service Society'),
    rating: Number.isFinite(place.rating) ? place.rating : undefined,
    reviewCount: Number.isInteger(place.userRatingCount) ? place.userRatingCount : undefined,
    reviews,
    reviewsUrl: googleLink(place.googleMapsLinks?.reviewsUri || place.googleMapsLinks?.placeUri),
    writeReviewUrl: googleLink(place.googleMapsLinks?.writeAReviewUri),
    attributions: (Array.isArray(place.attributions) ? place.attributions : []).map(item => ({
      name: String(item.provider || ''), url: attributionLink(item.providerUri),
    })),
  };
}
