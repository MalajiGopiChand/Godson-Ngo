import { test } from 'node:test';
import assert from 'node:assert/strict';
import { googleLink, normalizeGoogleReviews, reviewLinks } from '../lib/google-reviews.mjs';

test('review actions reject lookalike Google domains and unsafe protocols', () => {
  for (const url of ['javascript:alert(1)', 'https://google.com.evil.test/review', 'http://google.com', '//google.com']) assert.equal(googleLink(url), '');
  assert.equal(googleLink('https://maps.app.goo.gl/example'), 'https://maps.app.goo.gl/example');
  assert.equal(reviewLinks({}, '').writeReviewUrl, '');
});
test('Google review normalization preserves attribution, original text, and all rating values', () => {
  const data = normalizeGoogleReviews({ reviews: [{ name: 'one', rating: 2, authorAttribution: { displayName: 'Author', uri: 'https://www.google.com/maps/contrib/1' }, originalText: { text: '<script>original</script>', languageCode: 'te' }, text: { text: 'translated' }, googleMapsUri: 'https://www.google.com/maps/reviews/1' }, { rating: 9, authorAttribution: { displayName: 'Invalid' } }] });
  assert.equal(data.reviews.length, 1);
  assert.equal(data.reviews[0].rating, 2);
  assert.equal(data.reviews[0].text, '<script>original</script>');
  assert.equal(data.reviews[0].language, 'te');
  assert.equal(data.reviews[0].author, 'Author');
});
