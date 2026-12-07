/**
 * TraceIt — Dark Mode Open Full-Bleed Landing Hero
 * DarkHeroBanner.jsx
 *
 * Open #0A0A0C dark-mode-only hero directly above the fanned cards
 * showcase, using TraceIt's exact Light Mode copy and earlier editorial
 * Outfit + Instrument Serif typography alongside the monochrome halftone
 * handshake artwork blended cleanly into pure black.
 */

import React from 'react';
import '../css/dark-hero-banner.css';

export default function DarkHeroBanner({ onNavigate }) {
  return (
    <section className="dark-hero-banner" id="hero" aria-label="Hero section">
      <div className="dark-hero-banner__inner">
        {/* Seamless Monochrome Handshake Artwork Anchored Right */}
        <div className="dark-hero-banner__media" aria-hidden="true">
          <img
            src="/images/hero-handshake.jpg"
            alt=""
            className="dark-hero-banner__img"
          />
        </div>

        <div className="dark-hero-banner__scrim" aria-hidden="true" />

        {/* Left Typography & Landing Actions Column */}
        <div className="dark-hero-banner__content">
          <div className="dark-hero-banner__badge">
            <span>✨</span> Smart Lost &amp; Found for Campuses
          </div>

          <h1 className="dark-hero-banner__title">
            Lost Something?<br />
            <span className="gradient-text">TraceIt Finds It.</span>
          </h1>

          <p className="dark-hero-banner__subtitle">
            A centralized platform where students report lost and found items.
            Our smart matching engine connects owners with finders — automatically.
          </p>

          <div className="dark-hero-banner__cta">
            <button
              type="button"
              className="dark-hero-cta-primary"
              onClick={() => onNavigate && onNavigate('report-lost')}
            >
              <span>Report Lost Item</span>
              <span className="dark-hero-cta-primary__badge" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="8 7 17 7 17 16" />
                </svg>
              </span>
            </button>

            <button
              type="button"
              className="dark-hero-cta-secondary"
              onClick={() => onNavigate && onNavigate('browse')}
            >
              Browse Items
            </button>
          </div>
        </div>

        {/* Subtle Floating Cursor-Tag Micro-Pills */}
        <div className="dark-hero-tag dark-hero-tag--secured" aria-hidden="true">
          <span className="dark-hero-tag__dot" />
          <span>Item: Secured</span>
        </div>

        <div className="dark-hero-tag dark-hero-tag--matched" aria-hidden="true">
          <span className="dark-hero-tag__dot dark-hero-tag__dot--lime" />
          <span>Matched</span>
        </div>
      </div>
    </section>
  );
}
