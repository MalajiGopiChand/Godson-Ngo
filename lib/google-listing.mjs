// Resolved from the organisation's official g.page review link.
export const googleListing = Object.freeze({
  placeId: 'ChIJj_NikA7hNToRnrWRXWZbmAg',
  writeReviewUrl: 'https://g.page/r/CZ61kV1mW5gIEAE/review',
  mapsUrl: 'https://www.google.com/maps?cid=619345443978065310',
  embedUrl: 'https://www.google.com/maps?cid=619345443978065310&output=embed',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Godson%20Social%20Service%20Society&destination_place_id=ChIJj_NikA7hNToRnrWRXWZbmAg',
});

export function googleMapEmbed(input) {
  try {
    const url = new URL(input);
    if (url.protocol === 'https:' && !url.username && !url.password &&
      ['google.com', 'www.google.com', 'maps.google.com'].includes(url.hostname) &&
      (url.pathname.startsWith('/maps/embed') || url.pathname === '/maps' && url.searchParams.get('output') === 'embed')) return url.href;
  } catch { /* Use the verified listing when no valid embed has been configured. */ }
  return googleListing.embedUrl;
}

export function googleMapDirections(input) {
  const legacy = 'https://www.google.com/maps/search/?api=1&query=Pothavarappadu+Agiripalli+Andhra+Pradesh';
  try {
    const url = new URL(input);
    if (url.href !== legacy && url.protocol === 'https:' && !url.username && !url.password &&
      ['google.com', 'www.google.com', 'maps.google.com', 'maps.app.goo.gl', 'g.page'].includes(url.hostname)) return url.href;
  } catch { /* Fall back to directions to the exact business listing. */ }
  return googleListing.directionsUrl;
}
