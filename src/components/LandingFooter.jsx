/**
 * TraceIt — Editorial Pre-Footer CTA & Matte Charcoal Footer
 * LandingFooter.jsx
 *
 * Pre-footer headline ("Ready to find what's missing?") + pill CTA,
 * proportional monochrome line-art campus students strip + speech bubble,
 * seated figure overlapping top-right edge of the matte charcoal container,
 * inline match alert form, and restored 4-column TraceIt link directory below.
 */

import React, { useState } from 'react';
import '../css/landing-footer.css';

function CampusLineArtStrip() {
  return (
    <svg viewBox="0 0 960 162" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Ground Horizon Hairline */}
      <line x1="16" y1="158" x2="944" y2="158" stroke="var(--char-ink)" strokeOpacity="0.14" strokeWidth="1.2" />

      {/* 1. Student walking with binder & wide-leg dark trousers */}
      <g transform="translate(52, 16)">
        <circle cx="24" cy="13" r="8" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.6" />
        <path d="M16 14C16 4 32 4 32 16L33 26M15 16L13 28" stroke="var(--char-ink)" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M14 27C14 23 34 23 35 28L37 64H12L14 27Z" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.6" strokeLinejoin="round" />
        <rect x="6" y="38" width="13" height="19" rx="2" fill="var(--char-accent)" fillOpacity="0.9" stroke="var(--char-ink)" strokeWidth="1.4" />
        <path d="M12 64H37L39 138H27L24 94L21 138H9L12 64Z" fill="var(--char-ink)" />
        <path d="M8 140H21M27 140H40" stroke="var(--char-ink)" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* 2. Student in dark sweater + suspenders + pale tailored trousers */}
      <g transform="translate(154, 10)">
        <circle cx="25" cy="13" r="8" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.6" />
        <path d="M18 10C19 3 31 3 32 10" stroke="var(--char-ink)" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M12 28C12 23 38 23 38 28L40 68H10L12 28Z" fill="var(--char-ink)" />
        <path d="M10 68H40L41 144H28L25 98L22 144H9L10 68Z" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M19 68V84M31 68V84" stroke="var(--char-ink)" strokeWidth="1.4" />
        <path d="M8 146H22M28 146H42" stroke="var(--char-ink)" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* 3. Student holding campus ID badge & backpack */}
      <g transform="translate(262, 22)">
        <circle cx="23" cy="12" r="7.5" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.6" />
        <path d="M15 11C16 4 30 4 31 12" stroke="var(--char-ink)" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M12 25C12 21 34 21 34 25L36 60H10L12 25Z" fill="var(--char-tint)" stroke="var(--char-ink)" strokeWidth="1.6" strokeLinejoin="round" />
        <rect x="30" y="38" width="13" height="9" rx="1.5" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.4" />
        <line x1="33" y1="42.5" x2="40" y2="42.5" stroke="var(--char-accent)" strokeWidth="1.6" />
        <path d="M10 60H36L38 92H8L10 60Z" fill="var(--char-ink)" />
        <path d="M16 92L15 132M30 92L31 132" stroke="var(--char-ink)" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M11 134H19M27 134H36" stroke="var(--char-ink)" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* 4. Student in cardigan checking smartphone */}
      <g transform="translate(364, 15)">
        <circle cx="24" cy="13" r="8" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.6" />
        <path d="M17 10C18 4 30 4 31 11" stroke="var(--char-ink)" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M11 27C11 22 37 22 37 27L39 64H9L11 27Z" fill="var(--char-tint)" stroke="var(--char-ink)" strokeWidth="1.6" strokeLinejoin="round" />
        <rect x="19" y="39" width="10" height="15" rx="2" fill="var(--char-ink)" />
        <path d="M9 64H39L37 139H26L24 96L22 139H11L9 64Z" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M10 141H22M26 141H39" stroke="var(--char-ink)" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* 5. Center student looking up toward speech bubble */}
      <g transform="translate(468, 13)">
        <circle cx="24" cy="13" r="8" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.6" />
        <path d="M16 11C17 4 31 4 32 12" stroke="var(--char-ink)" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M11 27C11 22 37 22 37 27L38 66H10L11 27Z" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M10 66H38L40 141H27L24 97L21 141H8L10 66Z" fill="var(--char-ink)" />
        <path d="M7 143H21M27 143H41" stroke="var(--char-ink)" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* 6. Student in dark top holding small folder */}
      <g transform="translate(570, 14)">
        <circle cx="24" cy="13" r="8" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.6" />
        <path d="M16 12C17 4 31 4 32 14L34 25" stroke="var(--char-ink)" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M12 27C12 22 36 22 36 27L38 66H10L12 27Z" fill="var(--char-ink)" />
        <rect x="28" y="42" width="12" height="15" rx="2" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.4" />
        <path d="M10 66H38L40 140H27L24 96L21 140H8L10 66Z" fill="var(--char-tint)" stroke="var(--char-ink)" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M7 142H21M27 142H41" stroke="var(--char-ink)" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* 7. Student walking with open laptop */}
      <g transform="translate(674, 11)">
        <circle cx="24" cy="13" r="8" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.6" />
        <path d="M16 11C17 4 32 4 33 12" stroke="var(--char-ink)" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M11 27C11 22 37 22 37 27L39 67H9L11 27Z" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M31 42H51L48 56H28L31 42Z" fill="var(--char-ink)" />
        <circle cx="39" cy="49" r="1.6" fill="var(--char-surface)" />
        <path d="M9 67H39L43 143H30L24 98L17 143H5L9 67Z" fill="var(--char-ink)" />
        <path d="M3 145H17M30 145H44" stroke="var(--char-ink)" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* 8. Far-right student standing with hoodie */}
      <g transform="translate(884, 18)">
        <circle cx="22" cy="13" r="7.5" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.6" />
        <path d="M14 13C15 5 29 5 30 14" stroke="var(--char-ink)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M11 26C11 22 33 22 33 26L35 62H9L11 26Z" fill="var(--char-surface)" stroke="var(--char-ink)" strokeWidth="1.6" strokeLinejoin="round" />
        <rect x="14" y="38" width="16" height="14" rx="2" fill="var(--char-tint)" stroke="var(--char-ink)" strokeWidth="1.4" />
        <path d="M9 62H35L36 135H25L22 93L19 135H8L9 62Z" fill="var(--char-ink)" />
        <path d="M7 137H19M25 137H37" stroke="var(--char-ink)" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function SeatedOverlappingCharacter() {
  return (
    <svg viewBox="0 0 96 118" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="46" cy="17" r="9" fill="#FFFFFF" stroke="#111114" strokeWidth="1.6" />
      <path d="M37 17C37 7 55 7 56 21L60 35" stroke="#111114" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M36 18L33 34" stroke="#111114" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M32 33C32 27 60 27 60 33L61 63H31L32 33Z" fill="#27272A" stroke="#111114" strokeWidth="1.6" strokeLinejoin="round" />
      {/* Notebook held across lap */}
      <path d="M24 55L45 50L65 56L59 71L41 68L22 70L24 55Z" fill="#FFFFFF" stroke="#111114" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="44" y1="51" x2="41" y2="68" stroke="#E11D48" strokeWidth="1.5" />
      {/* Wide tailored legs crossing dark card top edge */}
      <path d="M31 67H45L36 104H22L31 67Z" fill="#FFFFFF" stroke="#111114" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M47 67H60L53 106H40L47 67Z" fill="#E4E4E7" stroke="#111114" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M19 105H34M38 107H52" stroke="#E11D48" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export default function LandingFooter({ onNavigate, scrollToSection }) {
  const [alertEmail, setAlertEmail] = useState('');
  const [campusZone, setCampusZone] = useState('all');
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    const cleaned = alertEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setStatusMessage('Please enter a valid university email address.');
      return;
    }

    try {
      localStorage.setItem(
        'traceit_match_alert_sub',
        JSON.stringify({ email: cleaned, campus: campusZone, updatedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage quota errors in private browsing
    }

    const zoneLabel = campusZone === 'all' ? 'All Campus Zones' : campusZone === 'main' ? 'Main Campus' : 'Hostels';
    setStatusMessage(`Match alerts active for ${cleaned} (${zoneLabel}).`);
    setAlertEmail('');
  };

  return (
    <footer className="landing-footer-wrap" id="footer">
      {/* Pre-Footer Editorial CTA */}
      <div className="footer-prefooter">
        <h2 className="footer-prefooter__title">Ready to find what&apos;s missing?</h2>
        <button
          type="button"
          className="footer-prefooter__btn"
          onClick={() => onNavigate('report-lost')}
        >
          <span>Report an Item</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {/* Main Illustration-Anchored Alert Card */}
      <div className="footer-stage">
        <div className="footer-stage__glow" aria-hidden="true" />

        <div className="footer-characters" aria-hidden="true">
          <span className="footer-bubble">is it really free?</span>
          <CampusLineArtStrip />
        </div>

        <div className="footer-card">
          <div className="footer-card__sitter" aria-hidden="true">
            <SeatedOverlappingCharacter />
          </div>

          <h3 className="footer-card__headline">Never miss a campus match.</h3>
          <p className="footer-card__sub">
            Get instant alerts when a found item matches your description.
          </p>

          <form className="footer-form" onSubmit={handleSubscribe} noValidate>
            <input
              type="email"
              className="footer-form__input"
              placeholder="yourname@university.edu"
              aria-label="Campus email for match alerts"
              value={alertEmail}
              onChange={(e) => {
                setAlertEmail(e.target.value);
                if (statusMessage) setStatusMessage('');
              }}
            />

            <div className="footer-form__select-wrap">
              <select
                className="footer-form__select"
                aria-label="Select campus zone"
                value={campusZone}
                onChange={(e) => setCampusZone(e.target.value)}
              >
                <option value="all">Campus: All</option>
                <option value="main">Campus: Main</option>
                <option value="hostels">Campus: Hostels</option>
              </select>
              <svg className="footer-form__select-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>

            <button type="submit" className="footer-form__submit">
              Notify Me
            </button>
          </form>

          {statusMessage && (
            <p className="footer-form__status" role="status" aria-live="polite">
              {statusMessage}
            </p>
          )}
        </div>
      </div>

      {/* Classic 4-Column TraceIt Sitemap & Info Cleanly Anchored Below */}
      <div className="footer-directory">
        <div className="footer-directory__grid">
          <div>
            <a
              href="#/"
              className="navbar__brand"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}
            >
              <div className="navbar__logo" style={{ width: '32px', height: '32px' }} aria-hidden="true">
                <img src="/images/logo-icon.png" alt="TraceIt" className="navbar__logo-img" width="32" height="32" />
              </div>
              <span style={{ fontWeight: 800, fontSize: 'var(--text-lg)' }}>
                Trace<span className="gradient-text">It</span>
              </span>
            </a>
            <p className="footer-directory__desc">
              A centralized Lost &amp; Found platform for educational campuses. Private, instant, and built for rapid item recovery.
            </p>
          </div>

          <div>
            <p className="footer-directory__title">App</p>
            <nav className="footer-directory__links" aria-label="App links">
              <a href="#/dashboard" onClick={(e) => { e.preventDefault(); onNavigate('dashboard'); }}>Dashboard</a>
              <a href="#/browse" onClick={(e) => { e.preventDefault(); onNavigate('browse'); }}>Browse Items</a>
              <a href="#/matches" onClick={(e) => { e.preventDefault(); onNavigate('matches'); }}>Smart Matches</a>
              <a href="#/settings" onClick={(e) => { e.preventDefault(); onNavigate('settings'); }}>Settings</a>
              <a href="#/login" onClick={(e) => { e.preventDefault(); onNavigate('login'); }}>Sign In / Register</a>
            </nav>
          </div>

          <div>
            <p className="footer-directory__title">Report</p>
            <nav className="footer-directory__links" aria-label="Report links">
              <a href="#/report-lost" onClick={(e) => { e.preventDefault(); onNavigate('report-lost'); }}>Report Lost Item</a>
              <a href="#/report-found" onClick={(e) => { e.preventDefault(); onNavigate('report-found'); }}>Report Found Item</a>
            </nav>
          </div>

          <div>
            <p className="footer-directory__title">Project</p>
            <nav className="footer-directory__links" aria-label="Project links">
              <a href="#features" onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}>Features</a>
              <a href="#how-it-works" onClick={(e) => { e.preventDefault(); scrollToSection('how-it-works'); }}>How It Works</a>
              <a href="#faq" onClick={(e) => { e.preventDefault(); scrollToSection('faq'); }}>FAQ</a>
              <a href="#/login" onClick={(e) => { e.preventDefault(); onNavigate('login'); }}>Campus Portal</a>
            </nav>
          </div>
        </div>

        <div className="footer-directory__bottom">
          <p>© 2026 TraceIt. Campus Lost &amp; Found.</p>
          <div className="footer-directory__meta-right">
            <p>100% client-side · Instant JS matching · Privacy-first</p>
            <button
              type="button"
              className="footer-top-btn"
              aria-label="Back to top"
              title="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
