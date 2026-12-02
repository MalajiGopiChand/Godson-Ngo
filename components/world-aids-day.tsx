import type { ReactNode } from 'react';
import { CalendarDays, MapPin, HeartHandshake, BookOpen, ShieldCheck, MessageCircle } from 'lucide-react';
import { aidsDayRoute } from '@/lib/world-aids-day';
import { whatsappLink } from '@/lib/links.mjs';
import { type ContentData, value } from '@/lib/types';

export function WorldAidsDayBanner() {
  return <section className="container aids-feature" aria-labelledby="aids-feature-title">
    <div className="aids-feature-copy">
      <span className="aids-kicker">WORLD AIDS DAY · 1 DECEMBER 2027</span>
      <h2 id="aids-feature-title">Awareness brings hope.<br /><em>Compassion brings us together.</em></h2>
      <p>Join Godson’s commitment to HIV awareness, dignity and community care. Discover our 2027 programme and moments from our earlier outreach.</p>
      <a className="button aids-button" href={aidsDayRoute}>Explore the awareness programme</a>
    </div>
    <figure><img src="/media/world-aids-day/community-support.jpeg" alt="Godson team and community members at an earlier World AIDS Day programme" loading="lazy" /><figcaption>From our 2026 community programme</figcaption></figure>
  </section>;
}

export default function WorldAidsDayPage({ photographs, press, settings }: { photographs: ReactNode; press: ReactNode; settings: ContentData }) {
  return <>
    <section className="aids-hero">
      <div className="container aids-hero-grid">
        <div className="aids-hero-copy">
          <span className="aids-kicker">GODSON SOCIAL SERVICE SOCIETY</span>
          <div className="aids-date"><CalendarDays size={18} /><time dateTime="2027-12-01">1 December 2027</time><span>Upcoming programme</span></div>
          <h1>World AIDS Day.<br /><em>Awareness. Dignity. Care.</em></h1>
          <p>A more informed community. A kinder conversation. A shared commitment to stand beside one another.</p>
          <div className="button-row"><a className="button aids-button" href="#programme">About the programme</a><a className="aids-text-link" href="#community-archive">Explore our community archive</a></div>
          <div className="aids-location"><MapPin size={18} />Serving Pothavarappadu, Agiripalli Mandal, Andhra Pradesh</div>
        </div>
        <figure className="aids-hero-photo"><img src="/media/world-aids-day/community-together.jpeg" alt="Community members and Godson volunteers with support kits during the 2026 awareness programme" fetchPriority="high" /><figcaption><HeartHandshake size={19} /><span>Care begins with community.<small>Photograph from the 2026 programme</small></span></figcaption></figure>
      </div>
    </section>
    <section id="programme" className="section container aids-programme" aria-labelledby="aids-programme-title">
      <div><span className="aids-kicker">OUR COMMITMENT FOR 2027</span><h2 id="aids-programme-title">Let understanding lead the way.</h2><p>For World AIDS Day on 1 December 2027, Godson Social Service Society is planning an awareness programme that puts people first: encouraging informed conversations about HIV, challenging stigma and strengthening community support.</p><p>Building on our earlier outreach, our focus is to bring together community members, volunteers and supporters around knowledge, respect and practical care.</p></div>
      <aside className="aids-programme-note"><CalendarDays size={28} /><h3>Be part of the programme</h3><p><strong>Wednesday, 1 December 2027</strong></p><p>Programme timings, venue and activities will be shared by the Godson team. Contact us to ask about participation, volunteering or support.</p><a className="text-link" href={whatsappLink(settings.whatsapp, 'Hello Godson team, I would like details about the World AIDS Day awareness programme on 1 December 2027.')} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} />Ask the Godson team</a></aside>
    </section>
    <section className="aids-awareness" aria-labelledby="aids-awareness-title"><div className="container">
      <div className="aids-section-heading"><span className="aids-kicker">KNOW MORE. CARE MORE.</span><h2 id="aids-awareness-title">Knowledge replaces fear.</h2><p>Simple facts can help build a more supportive community.</p></div>
      <div className="aids-awareness-grid">
        <article><BookOpen size={28} /><h3>Understand HIV</h3><p>HIV affects the immune system. AIDS is the most advanced stage of HIV infection. Learning the difference helps us speak with clarity and care.</p></article>
        <article><ShieldCheck size={28} /><h3>Testing opens a path to care</h3><p>An HIV test is the way to know your status. A qualified healthcare professional can advise on testing, prevention and treatment.</p></article>
        <article><HeartHandshake size={28} /><h3>Choose dignity over stigma</h3><p>HIV is not spread by hugging, shaking hands or sharing food. Everyday kindness and inclusion belong in every community.</p></article>
      </div>
      <p className="aids-health-source">Health information: <a href="https://www.who.int/news-room/questions-and-answers/item/hiv-aids" target="_blank" rel="noopener noreferrer">World Health Organization — HIV and AIDS</a> and <a href="https://www.hiv.gov/hiv-basics/overview/about-hiv-and-aids/how-is-hiv-transmitted" target="_blank" rel="noopener noreferrer">HIV.gov — HIV transmission</a>. For personal health advice, speak with a qualified healthcare professional.</p>
    </div></section>
    <section id="community-archive" className="section container aids-archive" aria-labelledby="aids-archive-title">
      <div className="aids-section-heading"><span className="aids-kicker">FROM OUR 2026 PROGRAMME</span><h2 id="aids-archive-title">Moments of solidarity.</h2><p>Photographs from our earlier awareness gathering and community support activities. Select any photograph to view it in full.</p></div>
      <div className="aids-archive-label"><CalendarDays size={18} /><span><strong>2026 community archive</strong>These photographs accompany newspaper reports dated 2 December 2026. The 2027 programme is upcoming.</span></div>
      {photographs}
      <p className="aids-photo-note">These are photographs of a community event. A person’s presence does not indicate their HIV status.</p>
    </section>
    <section className="aids-press-section" aria-labelledby="aids-press-title"><div className="container section aids-press">
      <div className="aids-section-heading"><span className="aids-kicker">IN THE LOCAL PRESS</span><h2 id="aids-press-title">Our work, in their words.</h2><p>Four Telugu newspaper clippings share the story of our earlier awareness and support programme. Open a report to read the original image.</p></div>
      {press}
    </div></section>
    <section className="section container aids-invitation"><HeartHandshake size={40} /><h2>A little understanding.<br />A lasting act of care.</h2><p>Share your time, help spread awareness or speak with us about supporting community outreach.</p><div className="button-row"><a className="button aids-button" href="/volunteer">Volunteer with Godson</a><a className="button outline" href="/contact">Contact our team</a></div><p className="aids-contact">{value(settings, 'title', 'Godson Social Service Society')} · Andhra Pradesh</p></section>
  </>;
}
