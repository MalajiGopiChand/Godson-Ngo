'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MessageSquareQuote, Star } from 'lucide-react';
import { googleLink } from '@/lib/google-reviews.mjs';
import type { ContentData } from '@/lib/types';

type Review = { id: string; author: string; authorUrl: string; rating: number; text: string; language: string; date: string; url: string };
type Feed = { status: string; reviews: Review[]; rating?: number; reviewCount?: number; reviewsUrl?: string; writeReviewUrl?: string; attributions?: { name: string; url: string }[] };
function Stars({ rating }: { rating: number }) {
  return <span className="review-stars" aria-label={`${rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} aria-hidden="true" fill={i < Math.round(rating) ? 'currentColor' : 'none'} />)}</span>;
}

export default function GoogleReviews({ settings, full = false }: { settings: ContentData; full?: boolean }) {
  const section = useRef<HTMLElement>(null);
  const [feed, setFeed] = useState<Feed | null>(null);
  const [expanded, setExpanded] = useState<string[]>([]);
  useEffect(() => {
    let active = true;
    let visible = false;
    let lastLoaded = 0;
    let controller: AbortController | undefined;
    const load = async () => {
      if (!visible || Date.now() - lastLoaded < 300000) return;
      lastLoaded = Date.now();
      controller?.abort(); controller = new AbortController();
      try {
        const response = await fetch('/api/google-reviews', { cache: 'no-store', signal: controller.signal });
        if (!response.ok) throw new Error('Reviews unavailable');
        const next: Feed = await response.json();
        if (active) setFeed(next);
      } catch { if (active && !controller.signal.aborted) setFeed({ status: 'unavailable', reviews: [] }); }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) void load();
    }, { rootMargin: '150px' });
    if (section.current) observer.observe(section.current);
    const focus = () => { void load(); };
    window.addEventListener('focus', focus);
    return () => { active = false; controller?.abort(); observer.disconnect(); window.removeEventListener('focus', focus); };
  }, []);
  const reviews = feed?.status === 'connected' ? feed.reviews.slice(0, full ? 5 : 4) : [];
  const reviewsUrl = googleLink(feed?.reviewsUrl || settings.google_reviews_url);
  const writeUrl = googleLink(feed?.writeReviewUrl || settings.google_write_review_url);
  return <section ref={section} className="section container google-reviews-section" aria-labelledby="community-reviews-title">
    <div className="reviews-heading">
      <div><span className="eyebrow green">VOICES FROM OUR COMMUNITY</span><h2 id="community-reviews-title">Care leaves a lasting impression.</h2><p>Every visit has a story. We would love to hear yours.</p></div>
      <div className="reviews-actions">
        {writeUrl && <a className="button" href={writeUrl} target="_blank" rel="noopener noreferrer">Write a Google review<ArrowUpRight size={17} /></a>}
        {reviewsUrl && <a className="text-link" href={reviewsUrl} target="_blank" rel="noopener noreferrer">See all reviews on Google<ArrowUpRight size={16} /></a>}
        {!full && <a className="text-link" href="/reviews">Community reviews<ArrowUpRight size={16} /></a>}
      </div>
    </div>
    {feed?.status === 'connected' && <div className="google-review-summary">
      <img src="/media/google-maps-attribution.svg" alt="Google Maps" width="101" height="18" />
      {typeof feed.rating === 'number' && <><strong>{feed.rating.toFixed(1)}</strong><Stars rating={feed.rating} /></>}
      {typeof feed.reviewCount === 'number' && <span>{feed.reviewCount.toLocaleString()} Google review{feed.reviewCount === 1 ? '' : 's'}</span>}
      <small>Selected reviews provided by Google</small>
    </div>}
    {reviews.length > 0 ? <div className="reviews-grid">{reviews.map(review => <article className="review-card" key={review.id}>
      <div className="review-author"><span className="review-avatar" aria-hidden="true">{review.author.charAt(0)}</span><div>{review.authorUrl ? <a href={review.authorUrl} target="_blank" rel="noopener noreferrer">{review.author}<ArrowUpRight size={13} /></a> : <strong>{review.author}</strong>}<small>{review.date}</small></div></div>
      <Stars rating={review.rating} />
      {review.text ? <><p lang={review.language || undefined} className={expanded.includes(review.id) ? '' : 'review-excerpt'}>{review.text}</p>{review.text.length > 230 && <button className="review-expand" onClick={() => setExpanded(ids => ids.includes(review.id) ? ids.filter(id => id !== review.id) : [...ids, review.id])} aria-expanded={expanded.includes(review.id)}>{expanded.includes(review.id) ? 'Read less' : 'Read more'}</button>}</> : <p className="rating-only">This reviewer left a star rating.</p>}
      {review.url && <a className="review-source" href={review.url} target="_blank" rel="noopener noreferrer">View original on Google Maps<ArrowUpRight size={13} /></a>}
    </article>)}</div> : <div className="review-invitation">
      <div className="review-invitation-photo"><img src="/media/learning-together.png" alt="Children sharing a happy moment at Godson" loading="lazy" /></div>
      <div><span className="review-quote-icon"><MessageSquareQuote size={31} /></span><h3>Your experience can help someone else.</h3><p>Have you visited, volunteered or been part of our community? Your honest feedback helps others get to know Godson.</p>{writeUrl ? <a className="text-link" href={writeUrl} target="_blank" rel="noopener noreferrer">Share your experience on Google<ArrowUpRight size={16} /></a> : <a className="text-link" href="/contact">Connect with our team<ArrowUpRight size={16} /></a>}</div>
    </div>}
    {(writeUrl || reviewsUrl) && <p className="review-note">Reviews are written and published on Google. Reviews available through Google appear here on your next visit; publication and availability are managed by Google.</p>}
    {feed?.attributions?.map(attribution => attribution.url ? <a key={attribution.name} className="review-note" href={attribution.url} target="_blank" rel="noopener noreferrer">{attribution.name}</a> : <span key={attribution.name} className="review-note">{attribution.name}</span>)}
  </section>;
}
