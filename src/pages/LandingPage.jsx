/**
 * TraceIt — Landing Page Component
 * LandingPage.jsx
 *
 * Reproduces the original landing page (index.html) with complete fidelity:
 * navigation bar with auth status, hero section with live counters, feature cards,
 * interactive 4-step workflow, student testimonials, accordion FAQ, and call-to-action.
 */

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import ShowcaseDeck from '../components/ShowcaseDeck.jsx';
import DarkHeroBanner from '../components/DarkHeroBanner.jsx';
import LightHeroBanner from '../components/LightHeroBanner.jsx';
import SituationsGrid from '../components/SituationsGrid.jsx';
import PixelAvatar from '../components/PixelAvatar.jsx';
import LandingFooter from '../components/LandingFooter.jsx';
import '../css/landing-nav.css';
import '../css/landing-lower.css';

export default function LandingPage({
  onNavigate,
  theme,
  onToggleTheme,
}) {
  const { user, logout, openAvatarPicker } = useAuth();
  const [openFaq, setOpenFaq] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Scroll listener for the scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleFaq = (index) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  const faqItems = [
    {
      q: 'Is TraceIt free to use?',
      a: 'Yes, TraceIt is completely free for students, faculty, and campus staff — no subscriptions and no ads. Everything runs locally in your browser using localStorage.',
    },
    {
      q: 'Where is my data stored?',
      a: "All data is stored in your browser's localStorage. Nothing is sent to any server. This means data is private to your device, but you can export/import it as JSON for backup or sharing.",
    },
    {
      q: 'How does the Smart Matching work?',
      a: 'The matching engine is pure JavaScript. It scores each (lost, found) pair across category (+30), brand (+25), location (+20), color (+15), description keywords (+10), and name word overlap (+5). Pairs meeting your confidence threshold (default 30%, adjustable in Smart Matches & Settings) are shown as matches.',
    },
    {
      q: 'Can I upload a photo of the item?',
      a: 'Yes! You can upload an image (max 2MB) when reporting an item. You can also drag and drop the file. The image is stored as base64 in localStorage and shown on the item card and detail view.',
    },
    {
      q: 'Is there a mobile version?',
      a: 'TraceIt is fully responsive and works on all screen sizes — from mobile phones to wide desktop monitors. The sidebar collapses on mobile with a hamburger menu.',
    },
    {
      q: 'What keyboard shortcuts are available?',
      a: 'Press / to focus the search bar. Use Alt+D for Dashboard, Alt+L for Report Lost, Alt+F for Report Found, Alt+B for Browse, Alt+M for Matches, Alt+A for Analytics, Alt+S for Settings, and Alt+T to toggle the theme.',
    },
  ];

  return (
    <div>
      {/* ── Navigation ────────────────────────────────────── */}
      <header>
        <nav className="landing-nav" aria-label="Main navigation">
          <a
            href="#/"
            className="navbar__brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="TraceIt Home"
          >
            <div className="navbar__logo" aria-hidden="true">
              <img src="/images/logo-icon.png" alt="TraceIt" className="navbar__logo-img" width="36" height="36" />
            </div>
            <span style={{ fontSize: 'var(--text-xl)', fontWeight: 800 }}>
              Trace<span className="gradient-text">It</span>
            </span>
          </a>

          <div className="landing-nav__links">
            <a href="#features" onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}>
              Features
            </a>
            <a href="#how-it-works" onClick={(e) => { e.preventDefault(); scrollToSection('how-it-works'); }}>
              How It Works
            </a>
            <a href="#testimonials" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }}>
              Testimonials
            </a>
            <a href="#faq" onClick={(e) => { e.preventDefault(); scrollToSection('faq'); }}>
              FAQ
            </a>
          </div>

          <div id="landing-nav-actions" style={{ display: 'flex', gap: 'var(--space-3)', marginLeft: 'auto', alignItems: 'center' }}>
            <button
              id="landing-theme"
              className="landing-nav__theme-btn"
              onClick={onToggleTheme}
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    type="button"
                    className="pixel-avatar-trigger"
                    onClick={openAvatarPicker}
                    aria-label={`Change character avatar (${user.name})`}
                    title="Choose pixel character"
                  >
                    <PixelAvatar
                      id={user.avatarId}
                      seed={user.email || user.name}
                      size={32}
                    />
                  </button>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--clr-text-primary)' }}>
                    {user.name.split(' ')[0]}
                  </span>
                </div>
                <button
                  className="btn btn--primary btn--sm"
                  onClick={() => onNavigate('dashboard')}
                >
                  Dashboard
                </button>
                <button
                  className="navbar__icon-btn"
                  onClick={logout}
                  title="Sign out"
                  aria-label="Sign out"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <button
                  className="btn btn--ghost btn--sm"
                  onClick={() => onNavigate('login')}
                >
                  Sign In
                </button>
                <button
                  className="btn btn--primary btn--sm"
                  onClick={() => onNavigate('dashboard')}
                >
                  Open App
                </button>
              </div>
            )}
          </div>
        </nav>
      </header>

      <main id="main-content">
        {/* ── Hero (Dark Mode Banner vs Light Mode Fluted-Glass Hero) ── */}
        {theme === 'dark' ? (
          <DarkHeroBanner onNavigate={onNavigate} />
        ) : (
          <LightHeroBanner onNavigate={onNavigate} />
        )}

        {/* ── Fanned 5-Card Interactive Feature Showcase ── */}
        <ShowcaseDeck onNavigate={onNavigate} />

        {/* ── Stats Bar ───────────────────────────────── */}
        <div className="stats-bar" aria-label="Platform statistics">
          <div className="stats-bar__inner">
            <div>
              <div className="stats-bar__num">100%</div>
              <div className="stats-bar__label">Free to Use</div>
            </div>
            <div>
              <div className="stats-bar__num">24/7</div>
              <div className="stats-bar__label">Always Available</div>
            </div>
            <div>
              <div className="stats-bar__num">&lt;60s</div>
              <div className="stats-bar__label">To Report an Item</div>
            </div>
            <div>
              <div className="stats-bar__num">AI-Free</div>
              <div className="stats-bar__label">Smart JS Matching</div>
            </div>
          </div>
        </div>

        {/* ── How It Works ────────────────────────────── */}
        <section id="how-it-works" className="padded" style={{ background: 'var(--clr-surface)' }} aria-labelledby="steps-title">
          <div style={{ maxWidth: 'var(--content-max-width)', margin: '0 auto', padding: '0 var(--space-8)' }}>
            <header className="section-header">
              <p className="section-label">⚡ How It Works</p>
              <h2 className="section-title" id="steps-title">
                Four Steps to <span className="gradient-text">Recover</span> Your Item
              </h2>
              <p className="section-subtitle">
                TraceIt makes the entire process simple, fast, and stress-free.
              </p>
            </header>

            <div className="steps-grid">
              <div className="step step-line reveal visible">
                <div className="step__number" aria-hidden="true">1</div>
                <h3 className="step__title">Report Your Item</h3>
                <p className="step__desc">
                  Fill in the details — name, category, color, location, and a photo. Takes under a minute.
                </p>
              </div>

              <div className="step step-line reveal visible delay-1">
                <div className="step__number" aria-hidden="true">2</div>
                <h3 className="step__title">Get Matched Instantly</h3>
                <p className="step__desc">
                  Our scoring engine automatically compares your report against all existing items and ranks the best matches.
                </p>
              </div>

              <div className="step step-line reveal visible delay-2">
                <div className="step__number" aria-hidden="true">3</div>
                <h3 className="step__title">Contact the Finder</h3>
                <p className="step__desc">
                  Each report includes contact info. Reach out directly to the person who found your item.
                </p>
              </div>

              <div className="step reveal visible delay-3">
                <div className="step__number" aria-hidden="true">4</div>
                <h3 className="step__title">Mark as Resolved</h3>
                <p className="step__desc">
                  Once recovered, mark the item as resolved to keep the platform clean and updated for others.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Testimonials (2026 Asymmetric Grid for Light & Dark Modes) ── */}
        <SituationsGrid onNavigate={onNavigate} />

        {/* ── FAQ ─────────────────────────────────────── */}
        <section id="faq" className="padded" style={{ background: 'var(--clr-surface)' }} aria-labelledby="faq-title">
          <div style={{ maxWidth: 'var(--content-max-width)', margin: '0 auto', padding: '0 var(--space-8)' }}>
            <header className="section-header">
              <div className="landing-eyebrow">
                <span className="landing-eyebrow__dot" aria-hidden="true" />
                <span>FAQ</span>
              </div>
              <h2 className="section-title" id="faq-title">
                Frequently Asked <span className="gradient-text">Questions</span>
              </h2>
            </header>

            <div className="faq-list--pro" role="list">
              {faqItems.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`} role="listitem">
                    <button
                      type="button"
                      className="faq-question--pro"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(idx)}
                    >
                      <span>{item.q}</span>
                      <span className="faq-chevron" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </span>
                    </button>
                    <div className={`faq-answer ${isOpen ? 'open' : ''}`} role="region">
                      <p>{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <LandingFooter onNavigate={onNavigate} scrollToSection={scrollToSection} />

      {/* Scroll-to-top button */}
      {showScrollTop && (
        <button
          id="scroll-to-top"
          className="visible"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          title="Scroll to top"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      )}
    </div>
  );
}
