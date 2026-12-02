'use client';
import { useEffect, useId, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, MessageSquareQuote, Pause, Play, Star } from 'lucide-react';
import { googleLink, reviewLinks } from '@/lib/google-reviews.mjs';
import type { ContentData } from '@/lib/types';

type Review = { id: string; author: string; authorUrl: string; rating: number; text: string; language: string; date: string; url: string };
type Feed = { status: string; reviews: Review[]; rating?: number; reviewCount?: number; reviewsUrl?: string; writeReviewUrl?: string; attributions?: { name: string; url: string }[] };
function Stars({ rating }: { rating: number }) {
  return <span className="review-stars" aria-label={`${rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} aria-hidden="true" fill={i < Math.round(rating) ? 'currentColor' : 'none'} />)}</span>;
}

export default function GoogleReviews({ settings, full = false }: { settings: ContentData; full?: boolean }) {
  const section = useRef<HTMLElement>(null);
  const titleId = useId();
  const carouselId = useId();
  const [feed, setFeed] = useState<Feed | null>(null);
  const [expanded, setExpanded] = useState<string[]>([]);
  const [carouselRef, carousel] = useEmblaCarousel({ align: 'start', loop: true });
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const reviews = feed?.status === 'connected' ? feed.reviews.filter(review => review.rating === 4 || review.rating === 5) : [];

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (!carousel) return;
    const update = () => { setSelected(carousel.selectedScrollSnap()); setSnaps(carousel.scrollSnapList()); };
    update();
    carousel.on('select', update).on('reInit', update);
    return () => { carousel.off('select', update).off('reInit', update); };
  }, [carousel]);
  useEffect(() => {
    if (!carousel || paused || hovered || reducedMotion || expanded.length || reviews.length < 2) return;
    const timer = setInterval(() => {
      if (!document.hidden && section.current && section.current.getBoundingClientRect().bottom > 0 && section.current.getBoundingClientRect().top < window.innerHeight) carousel.scrollNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [carousel, paused, hovered, reducedMotion, expanded.length, reviews.length]);
  useEffect(() => {
    let active = true;
    let visible = false;
    let lastLoaded = 0;
    let controller: AbortController | undefined;
    const load = async () => {
      if (!visible || Date.now() - lastLoaded < 300000) return;
      lastLoaded = Date.now();
      controller?.abort();
      const request = new AbortController();
      controller = request;
      try {
        const response = await fetch('/api/google-reviews', { cache: 'no-store', signal: request.signal });
        if (!response.ok) throw new Error('Reviews unavailable');
        const next: Feed = await response.json();
        if (active) setFeed(next);
      } catch { if (active && !request.signal.aborted) setFeed({ status: 'unavailable', reviews: [] }); }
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
  const links = reviewLinks(settings, String(settings.google_place_id || '') || undefined);
  const reviewsUrl = googleLink(feed?.reviewsUrl) || links.reviewsUrl;
  const writeUrl = googleLink(feed?.writeReviewUrl) || links.writeReviewUrl;
  return <section ref={section} className="section container google-reviews-section" aria-labelledby={titleId}>
    <div className="reviews-heading">
      <div><span className="eyebrow green">VOICES FROM OUR COMMUNITY</span><h2 id={titleId}>Care leaves a lasting impression.</h2><p>Kind words from people who have shared in our journey.</p><span className="review-selection-label"><Star size={14} fill="currentColor" />Featured 4 &amp; 5 star Google reviews</span></div>
      <div className="reviews-actions">
        {writeUrl && <a className="button" href={writeUrl} target="_blank" rel="noopener noreferrer">Write a Google review</a>}
        {reviewsUrl && <a className="text-link" href={reviewsUrl} target="_blank" rel="noopener noreferrer">See all reviews on Google</a>}
        {!full && <a className="text-link" href="/reviews">Community reviews</a>}
      </div>
    </div>
    {feed?.status === 'connected' && <div className="google-review-summary">
      <img src="/media/google-maps-attribution.svg" alt="Google Maps" width="101" height="18" />
      {typeof feed.rating === 'number' && <><strong>{feed.rating.toFixed(1)}</strong><Stars rating={feed.rating} /></>}
      {typeof feed.reviewCount === 'number' && <span>{feed.reviewCount.toLocaleString()} Google review{feed.reviewCount === 1 ? '' : 's'}</span>}
      <small>Overall Google rating · all ratings included</small>
    </div>}
    {reviews.length > 0 ? <div className="reviews-carousel" role="region" aria-roledescription="carousel" aria-label="Featured Google reviews" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={event => { if (!(event.target instanceof Element && event.target.closest('[data-rotation-control]'))) setPaused(true); }}>
      <div className="reviews-viewport" id={carouselId} ref={carouselRef} onPointerDown={() => setPaused(true)} onKeyDown={event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); setPaused(true); if (event.key === 'ArrowLeft') carousel?.scrollPrev(reducedMotion); else carousel?.scrollNext(reducedMotion); } }}><div className="reviews-track">{reviews.map((review, index) => <div className="review-slide" key={review.id} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${reviews.length}`}><article className="review-card">
      <div className="review-card-top"><img src="/media/google-maps-attribution.svg" alt="Google Maps" width="101" height="18" /><MessageSquareQuote size={27} aria-hidden="true" /></div>
      <div className="review-author"><span className="review-avatar" aria-hidden="true">{review.author.charAt(0)}</span><div>{review.authorUrl ? <a href={review.authorUrl} target="_blank" rel="noopener noreferrer">{review.author}</a> : <strong>{review.author}</strong>}<small>{review.date}</small></div></div>
      <Stars rating={review.rating} />
      {review.text ? <><p lang={review.language || undefined} className={expanded.includes(review.id) ? '' : 'review-excerpt'}>{review.text}</p>{review.text.length > 230 && <button className="review-expand" onClick={() => setExpanded(ids => ids.includes(review.id) ? ids.filter(id => id !== review.id) : [...ids, review.id])} aria-expanded={expanded.includes(review.id)}>{expanded.includes(review.id) ? 'Read less' : 'Read more'}</button>}</> : <p className="rating-only">This reviewer left a star rating.</p>}
      {review.url && <a className="review-source" href={review.url} target="_blank" rel="noopener noreferrer">View original on Google Maps</a>}
    </article></div>)}</div></div>
      {snaps.length > 1 && <div className="review-carousel-controls">
        <div className="review-carousel-buttons"><button type="button" aria-label="Previous reviews" aria-controls={carouselId} onClick={() => { setPaused(true); carousel?.scrollPrev(reducedMotion); }}><ChevronLeft size={20} /></button><button type="button" aria-label="Next reviews" aria-controls={carouselId} onClick={() => { setPaused(true); carousel?.scrollNext(reducedMotion); }}><ChevronRight size={20} /></button></div>
        <div className="review-carousel-dots" aria-label="Choose review">{snaps.map((_, index) => <button type="button" key={index} aria-label={`Show review ${index + 1}`} aria-current={selected === index ? 'true' : undefined} aria-controls={carouselId} onClick={() => { setPaused(true); carousel?.scrollTo(index, reducedMotion); }}><span /></button>)}</div>
        <button type="button" data-rotation-control className="review-autoplay" onClick={() => setPaused(current => !current)} disabled={reducedMotion} aria-label={reducedMotion ? 'Automatic sliding disabled for reduced motion' : paused ? 'Play automatic review sliding' : 'Pause automatic review sliding'}>{paused || reducedMotion ? <Play size={15} /> : <Pause size={15} />}<span>{paused || reducedMotion ? 'Play' : 'Pause'}</span></button>
      </div>}
    </div> : !feed ? <div className="review-loading" role="status"><span className="review-loading-dot" />Loading community reviews from Google…</div> : <div className="review-invitation">
      <div className="review-invitation-photo"><img src="/media/learning-together.png" alt="Children sharing a happy moment at Godson" loading="lazy" /></div>
      <div><span className="review-quote-icon"><MessageSquareQuote size={31} /></span><h3>Your experience can help someone else.</h3><p>Have you visited, volunteered or been part of our community? Your honest feedback helps others get to know Godson.</p><a className="text-link" href={reviewsUrl} target="_blank" rel="noopener noreferrer">Read our community reviews on Google</a><a className="text-link review-invitation-write" href={writeUrl} target="_blank" rel="noopener noreferrer">Share your experience</a></div>
    </div>}
    <p className="review-note">This section features 4- and 5-star reviews selected from the reviews Google makes available. The overall rating includes all Google ratings. Visit Google to read every review.</p>
    {feed?.attributions?.map(attribution => attribution.url ? <a key={attribution.name} className="review-note" href={attribution.url} target="_blank" rel="noopener noreferrer">{attribution.name}</a> : <span key={attribution.name} className="review-note">{attribution.name}</span>)}
  </section>;
}
