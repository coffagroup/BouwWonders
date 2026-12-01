'use client';

import { useState } from 'react';
import { Arrow } from './Chrome';

const slides = [
  { image: 'badkamer-overzicht', category: 'Badkamers & sanitair', title: 'Warm, strak en tot in detail.', alt: 'Afgewerkte badkamer met warme tegels en houten wastafelmeubel' },
  { image: 'zolder-afgewerkt', category: 'Bouw & renovatie', title: 'Van zolder naar woonruimte.', alt: 'Afgewerkte zolder met brede dakkapel en houten vloer' },
  { image: 'interieur-maatwerk', category: 'Maatwerk interieur', title: 'Gemaakt voor jouw ruimte.', alt: 'Maatwerk interieur uit de projectgalerij van BouwWonders' },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const slide = slides[active];
  const move = (delta: number) => setActive(i => (i + delta + slides.length) % slides.length);
  return (
    <section className="hero-stage editorial-stage" aria-label="Welkom bij BouwWonders">
      <div className="shell hero editorial-hero">
        <div className="hero-copy">
          <div className="hero-kicker kicker"><i/> BOUW · RENOVATIE · INTERIEUR</div>
          <h1>Goed gebouwd.<br/><em>Mooi afgewerkt.</em></h1>
          <p>Van het eerste idee tot de laatste afwerking. BouwWonders brengt jouw woonwensen tot leven, met vakmanschap en één vast aanspreekpunt.</p>
          <div className="hero-actions">
            <a className="btn btn-accent" href="#contact">Vraag een offerte aan <Arrow/></a>
            <a className="hero-link" href="#projecten">Bekijk ons werk <Arrow down/></a>
          </div>
          <div className="hero-location"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg> Den Haag en omgeving</div>
          <div className="hero-drawing" aria-hidden="true"><svg viewBox="0 0 300 210" fill="none"><path d="M8 200V88L150 12l142 76v112M30 200V100L150 36l120 64v100M57 200V112h186v88M150 36v164M8 200h284M0 88h300M0 112h300M8 12h284M8 5v15M292 5v15" stroke="currentColor" strokeWidth=".8"/><path d="M57 200l186-88M57 112l186 88" stroke="currentColor" strokeWidth=".6" strokeDasharray="4 5"/></svg></div>
        </div>
        <div className="hero-showcase" aria-roledescription="carrousel" aria-label="Uitgelichte projecten">
          <div className="hero-visual">
            <img key={slide.image} className={'hero-photo'+(active===0?'':' slide-changed')} src={'/images/projects/'+slide.image+'.webp'} srcSet={'/images/projects/'+slide.image+'-small.webp 760w, /images/projects/'+slide.image+'.webp 1600w'} sizes="(max-width: 850px) 100vw, 55vw" alt={slide.alt} fetchPriority={active===0?'high':'auto'}/>
            <span className="editorial-image-tag"><span/> UIT EIGEN WERK</span>
            <a className="editorial-project-link" href="#projecten" aria-label="Bekijk alle projecten"><Arrow/></a>
          </div>
          <div className="editorial-caption">
            <div className="editorial-project-text" aria-live="polite"><small>{slide.category}</small><strong>{slide.title}</strong></div>
            <div className="editorial-controls">
              <span className="hero-counter">0{active+1}<span> / 0{slides.length}</span></span>
              <div className="hero-arrows"><button type="button" onClick={()=>move(-1)} aria-label="Vorig project"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5m7-7-7 7 7 7"/></svg></button><button type="button" onClick={()=>move(1)} aria-label="Volgend project"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg></button></div>
            </div>
          </div>
          <div className="editorial-progress" aria-hidden="true">{slides.map((item,i)=><span className={i===active?'active':''} key={item.image}/>)}</div>
        </div>
      </div>
    </section>
  );
}
