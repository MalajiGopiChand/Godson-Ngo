import { MapPin, Navigation, Phone } from 'lucide-react';
import { googleListing, googleMapDirections, googleMapEmbed } from '@/lib/google-listing.mjs';
import { value, type ContentData } from '@/lib/types';

export default function ContactMap({ settings }: { settings: ContentData }) {
  const directions = googleMapDirections(settings.maps_directions);
  return <section className="container contact-map-section" aria-labelledby="visit-map-title">
    <div className="contact-map-info">
      <span className="eyebrow green">FIND YOUR WAY TO GODSON</span>
      <h2 id="visit-map-title">A warm welcome awaits.</h2>
      <p>Visit our community. Meet the people behind the moments that matter.</p>
      <div className="map-address"><MapPin size={23} aria-hidden="true" /><div><strong>Godson Social Service Society</strong><address>{value(settings, 'address')}</address></div></div>
      <p className="map-visiting-hours">{value(settings, 'visiting_hours', 'Please call to arrange a visit.')}</p>
      <a className="button" href={directions} target="_blank" rel="noopener noreferrer"><Navigation size={18} />Get directions</a>
      <a className="text-link" href={googleListing.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
      {value(settings, 'phone') && <a className="map-call" href={`tel:${value(settings, 'phone').replace(/[^+\d]/g, '')}`}><Phone size={16} />Call before your visit</a>}
    </div>
    <div className="contact-map-frame"><iframe src={googleMapEmbed(settings.maps_embed)} title="Godson Social Service Society location on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><a className="map-open-link" href={googleListing.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={16} />View our location on Google Maps</a></div>
  </section>;
}
