import { test } from 'node:test';
import assert from 'node:assert/strict';
import { googleLink, normalizeGoogleReviews, reviewLinks } from '../lib/google-reviews.mjs';
import { googleListing, googleMapDirections, googleMapEmbed } from '../lib/google-listing.mjs';

test('review actions reject lookalike Google domains and unsafe protocols', () => {
  for (const url of ['javascript:alert(1)', 'https://google.com.evil.test/review', 'http://google.com', '//google.com']) assert.equal(googleLink(url), '');
  assert.equal(googleLink('https://maps.app.goo.gl/example'), 'https://maps.app.goo.gl/example');
  assert.equal(reviewLinks().writeReviewUrl, 'https://g.page/r/CZ61kV1mW5gIEAE/review');
  assert.match(reviewLinks().reviewsUrl, /ChIJj_NikA7hNToRnrWRXWZbmAg/);
});
test('Featured Google reviews preserve original text and attribution', () => {
  const data = normalizeGoogleReviews({ reviews: [{ name: 'one', rating: 4, authorAttribution: { displayName: 'Author', uri: 'https://www.google.com/maps/contrib/1' }, originalText: { text: '<script>original</script>', languageCode: 'te' }, text: { text: 'translated' }, googleMapsUri: 'https://www.google.com/maps/reviews/1' }, { rating: 9, authorAttribution: { displayName: 'Invalid' } }] });
  assert.equal(data.reviews.length, 1);
  assert.equal(data.reviews[0].rating, 4);
  assert.equal(data.reviews[0].text, '<script>original</script>');
  assert.equal(data.reviews[0].language, 'te');
  assert.equal(data.reviews[0].author, 'Author');
});


test('only 4- and 5-star reviews are featured without changing overall Google statistics', () => {
  const data = normalizeGoogleReviews({ rating: 3.8, userRatingCount: 99, reviews: [1, 2, 3, 4, 5, 4.5, 6, NaN, '5'].map(rating => ({ rating, authorAttribution: { displayName: 'Author' } })) });
  assert.deepEqual(data.reviews.map(review => review.rating), [4, 5]);
  assert.equal(data.rating, 3.8);
  assert.equal(data.reviewCount, 99);
  assert.deepEqual(normalizeGoogleReviews({ reviews: [{ rating: 5 }] }).reviews, []);
});

test('map embeds use the verified business and reject unsafe or lookalike destinations', () => {
  for (const url of ['', 'javascript:alert(1)', 'https://www.google.com.evil.test/maps/embed', 'https://www.google.com/maps?output=search', 'https://user:pass@www.google.com/maps/embed']) assert.equal(googleMapEmbed(url), googleListing.embedUrl);
  const custom = 'https://www.google.com/maps/embed?pb=custom';
  assert.equal(googleMapEmbed(custom), custom);
});


test('directions replace the old village search with the exact business and retain valid custom links', () => {
  assert.equal(googleMapDirections('https://www.google.com/maps/search/?api=1&query=Pothavarappadu+Agiripalli+Andhra+Pradesh'), googleListing.directionsUrl);
  assert.equal(googleMapDirections('javascript:alert(1)'), googleListing.directionsUrl);
  assert.equal(googleMapDirections('https://maps.app.goo.gl/example'), 'https://maps.app.goo.gl/example');
});
