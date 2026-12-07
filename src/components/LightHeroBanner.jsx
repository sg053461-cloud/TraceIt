/**
 * TraceIt — Light Mode Open Full-Bleed Landing Hero
 * LightHeroBanner.jsx
 *
 * Mirrors DarkHeroBanner's open full-bleed architectural layout, copy,
 * Outfit + Instrument Serif typography, CTAs, and cursor micro-pills,
 * calibrated for bright Light Mode (#F4F5FA) with the monochrome
 * crimson-rimmed hand and subtle 16-reed fluted glass refraction.
 */

import React from 'react';
import '../css/light-hero-banner.css';

const FLUTE_SHIFTS = [0, 2, 1, 3, 0, 2, 4, 1, 3, 0, 2, 4, 1, 3, 2, 0];

export default function LightHeroBanner({ onNavigate }) {
  return (
    <section className="light-hero-banner" id="hero" aria-label="Hero section">
      <div className="light-hero-banner__grain" aria-hidden="true" />

      <div className="light-hero-banner__inner">
        {/* Seamless Monochrome + Crimson Hand Artwork Anchored Right with Fluted Fingers */}
        <div className="light-hero-banner__media" aria-hidden="true">
          <div className="light-hero-banner__bloom" />

          {/* Sharp Back-of-Hand & Wrist (Right Side) */}
          <div className="light-hero-banner__hand-sharp">
            <img
              src="/images/hero-hand-light.jpg"
              alt=""
              className="light-hero-banner__img"
            />
          </div>

          {/* 16 Vertical Fluted Glass Strips Over Reaching Fingertips (Left-to-Center Half) */}
          <div className="light-hero-banner__flutes">
            {FLUTE_SHIFTS.map((shift, idx) => (
              <div
                key={idx}
                className="light-hero-banner__flute"
                style={{
                  '--flute-i': idx,
                  '--flute-shift': `${shift}px`,
                }}
              >
                <div className="light-hero-banner__flute-refract">
                  <img
                    src="/images/hero-hand-light.jpg"
                    alt=""
                    className="light-hero-banner__img light-hero-banner__flute-img"
                  />
                </div>
                <div className="light-hero-banner__flute-sheen" />
              </div>
            ))}
          </div>
        </div>

        <div className="light-hero-banner__scrim" aria-hidden="true" />

        {/* Left Typography & Landing Actions Column */}
        <div className="light-hero-banner__content">
          <div className="light-hero-banner__badge">
            <span>✨</span> Smart Lost &amp; Found for Campuses
          </div>

          <h1 className="light-hero-banner__title">
            Lost Something?<br />
            <span className="gradient-text">TraceIt Finds It.</span>
          </h1>

          <p className="light-hero-banner__subtitle">
            A centralized platform where students report lost and found items.
            Our smart matching engine connects owners with finders — automatically.
          </p>

          <div className="light-hero-banner__cta">
            <button
              type="button"
              className="light-hero-cta-primary"
              onClick={() => onNavigate && onNavigate('report-lost')}
            >
              <span>Report Lost Item</span>
              <span className="light-hero-cta-primary__badge" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="8 7 17 7 17 16" />
                </svg>
              </span>
            </button>

            <button
              type="button"
              className="light-hero-cta-secondary"
              onClick={() => onNavigate && onNavigate('browse')}
            >
              Browse Items
            </button>
          </div>
        </div>

        {/* Subtle Floating Cursor-Tag Micro-Pills */}
        <div className="light-hero-tag light-hero-tag--secured" aria-hidden="true">
          <span className="light-hero-tag__dot" />
          <span>Item: Secured</span>
        </div>

        <div className="light-hero-tag light-hero-tag--matched" aria-hidden="true">
          <span className="light-hero-tag__dot light-hero-tag__dot--crimson" />
          <span>Matched</span>
        </div>
      </div>
    </section>
  );
}
