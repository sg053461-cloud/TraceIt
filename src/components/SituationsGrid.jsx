/**
 * TraceIt — Testimonials / Reviews Asymmetric Grid Section
 * SituationsGrid.jsx
 *
 * Harmonizes with TraceIt's Outfit + Plus Jakarta Sans + Instrument Serif
 * typography system across both Light Mode and Dark Mode. Pairs calm,
 * high-craft live recovery proof in the left anchor card with 4 student
 * recovery stories and edge-aligned monochrome illustrations on the right.
 */

import React, { useMemo } from 'react';
import { getStorageStats, getLostItems, getFoundItems } from '../services/storage.js';
import { getAllMatches } from '../services/matching.js';
import '../css/situations-grid.css';

function IdRecoveredCrowdArt() {
  return (
    <svg viewBox="0 0 320 72" fill="none" aria-hidden="true">
      <g stroke="var(--art-stroke)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        {[24, 68, 114, 160, 206, 252, 296].map((cx, i) => (
          <g key={`b-${cx}`} opacity="0.45">
            <circle cx={cx} cy={24 + (i % 2) * 3} r="8" fill="var(--art-surface-deep)" />
            <path d={`M${cx - 13} 72 C${cx - 13} 49, ${cx + 13} 49, ${cx + 13} 72`} fill="var(--art-surface-deep)" />
          </g>
        ))}
        {[48, 102, 158, 214, 270].map((cx, idx) => {
          const yOff = idx % 2 === 0 ? 0 : 4;
          return (
            <g key={`f-${cx}`}>
              <circle cx={cx} cy={35 + yOff} r="10" fill="var(--art-surface)" />
              <circle cx={cx - 3.2} cy={34 + yOff} r="1.1" fill="var(--art-stroke)" stroke="none" />
              <circle cx={cx + 3.2} cy={34 + yOff} r="1.1" fill="var(--art-stroke)" stroke="none" />
              <path d={`M${cx - 2.5} ${38.5 + yOff} Q${cx} ${41.5 + yOff} ${cx + 2.5} ${38.5 + yOff}`} strokeWidth="1.1" />
              <path d={`M${cx - 16} 72 C${cx - 15} 51, ${cx + 15} 51, ${cx + 16} 72`} fill="var(--art-surface)" />
            </g>
          );
        })}
        <g transform="translate(142 6) rotate(-7)">
          <rect x="0" y="0" width="34" height="21" rx="3.5" fill="var(--art-surface)" stroke="var(--art-accent)" strokeWidth="1.35" />
          <circle cx="8.5" cy="10.5" r="2.8" stroke="var(--art-stroke)" strokeWidth="1" />
          <line x1="15" y1="8.5" x2="27" y2="8.5" stroke="var(--art-stroke)" strokeWidth="1.2" />
          <line x1="15" y1="13" x2="23" y2="13" stroke="var(--art-muted)" strokeWidth="1.1" />
        </g>
      </g>
    </svg>
  );
}

function SmartMatchRadarArt() {
  return (
    <svg width="200" height="72" viewBox="0 0 200 72" fill="none" aria-hidden="true">
      <ellipse cx="144" cy="54" rx="44" ry="15" stroke="var(--art-muted)" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.65" />
      <ellipse cx="144" cy="54" rx="28" ry="9.5" stroke="var(--art-stroke)" strokeWidth="1.1" opacity="0.6" />
      <ellipse cx="144" cy="54" rx="13" ry="4.5" fill="var(--art-surface-deep)" stroke="var(--art-stroke)" strokeWidth="1.1" />

      <g transform="translate(84 9) rotate(12)">
        <rect x="0" y="0" width="40" height="26" rx="5" fill="var(--art-surface)" stroke="var(--art-stroke)" strokeWidth="1.35" />
        <path d="M25 10 H40 V17 H25 A3.5 3.5 0 0 1 25 10 Z" fill="var(--art-surface-deep)" stroke="var(--art-stroke)" strokeWidth="1.2" />
        <circle cx="29.5" cy="13.5" r="1.5" fill="var(--art-accent)" />
      </g>

      <rect x="132" y="3" width="36" height="16" rx="8" fill="var(--art-surface)" stroke="var(--art-accent)" strokeWidth="1.1" />
      <text x="150" y="14" textAnchor="middle" fill="var(--art-accent)" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">
        87%
      </text>
    </svg>
  );
}

function AirPodsConnectArt() {
  return (
    <svg width="205" height="72" viewBox="0 0 205 72" fill="none" aria-hidden="true">
      <rect x="24" y="9" width="68" height="18" rx="9" fill="var(--art-surface)" stroke="var(--art-ok)" strokeWidth="1.1" />
      <text x="58" y="21" textAnchor="middle" fill="var(--art-ok)" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">
        Matched ✓
      </text>

      <g transform="translate(110 7) rotate(-9)">
        <rect x="0" y="0" width="50" height="65" rx="8" fill="var(--art-surface)" stroke="var(--art-stroke)" strokeWidth="1.35" />
        <rect x="5" y="6" width="40" height="45" rx="4" fill="var(--art-surface-deep)" stroke="var(--art-muted)" strokeWidth="0.9" />
        <circle cx="25" cy="26.5" r="9.5" stroke="var(--art-muted)" strokeWidth="1.2" />
        <path d="M20.5 26.5 L24 30 L30.5 23" stroke="var(--art-ok)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <path
        d="M150 47 C161 44, 173 51, 179 62 L183 72 L138 72 C138 63, 142 54, 150 47 Z"
        fill="var(--art-surface)"
        stroke="var(--art-stroke)"
        strokeWidth="1.3"
      />
    </svg>
  );
}

function VerifiedHandoverArt() {
  return (
    <svg width="205" height="72" viewBox="0 0 205 72" fill="none" aria-hidden="true">
      <circle cx="78" cy="24" r="12" fill="var(--art-surface)" stroke="var(--art-ok)" strokeWidth="1.2" strokeDasharray="3 2" />
      <path d="M72.5 24 L76.5 28 L84 20" stroke="var(--art-ok)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

      <g transform="translate(106 7)">
        <path d="M10 14 L34 4 L60 14 L36 24 Z" fill="var(--art-surface)" stroke="var(--art-stroke)" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M10 14 L10 39 L36 49 L36 24 Z" fill="var(--art-surface-deep)" stroke="var(--art-stroke)" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M36 24 L36 49 L60 39 L60 14 Z" fill="var(--art-surface)" stroke="var(--art-stroke)" strokeWidth="1.3" strokeLinejoin="round" />
      </g>

      <path
        d="M106 50 C114 57, 130 61, 148 58 L174 50 C180 48, 185 54, 182 60 L162 72 L102 72 C99 64, 101 55, 106 50 Z"
        fill="var(--art-surface)"
        stroke="var(--art-stroke)"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const REVIEWS = [
  {
    id: 'priya',
    tag: '🪪 ID Card · 2 hrs',
    quote:
      '"I lost my ID card before an exam. Someone found it and posted on TraceIt. I got it back within 2 hours!"',
    name: 'Priya Sharma',
    role: 'Computer Science, 3rd Year',
    initial: 'P',
    fullArt: true,
    renderArt: () => <IdRecoveredCrowdArt />,
  },
  {
    id: 'rahul',
    tag: '👛 Wallet · 87% Match',
    quote:
      '"I posted that I found a wallet, and smart matching instantly suggested the lost report. 87% score — spot on!"',
    name: 'Rahul Verma',
    role: 'Electronics Eng., 2nd Year',
    initial: 'R',
    fullArt: false,
    renderArt: () => <SmartMatchRadarArt />,
  },
  {
    id: 'anika',
    tag: '🎧 AirPods · Cafeteria',
    quote:
      '"My AirPods were lost in the cafeteria. A classmate found them and TraceIt connected us automatically."',
    name: 'Anika Patel',
    role: 'Business Admin, 4th Year',
    initial: 'A',
    fullArt: false,
    renderArt: () => <AirPodsConnectArt />,
  },
  {
    id: 'kabir',
    tag: '🛡️ Claim Shield · Verified',
    quote:
      '"Left my calculator in the lab before finals. Verification questions kept it safe until I proved ownership."',
    name: 'Kabir Mehta',
    role: 'Mechanical Eng., 2nd Year',
    initial: 'K',
    fullArt: false,
    renderArt: () => <VerifiedHandoverArt />,
  },
];

export default function SituationsGrid({ onNavigate }) {
  const proof = useMemo(() => {
    const stats = getStorageStats();
    const lost = getLostItems();
    const found = getFoundItems();
    const matches = getAllMatches(lost, found, 20);
    const recoveryRate = stats.total > 0 ? Math.round((stats.resolved / stats.total) * 100) : 0;

    return {
      totalItems: stats.total,
      resolvedCount: stats.resolved,
      recoveryRate,
      matchesCount: matches.length,
    };
  }, []);

  const handleLeadClick = () => {
    if (onNavigate) {
      onNavigate('browse');
    }
  };

  return (
    <section
      id="testimonials"
      className="testimonials-showcase"
      aria-labelledby="testimonials-title"
    >
      <div className="situations-container">
        {/* Harmonized TraceIt Section Header */}
        <header className="situations-header">
          <p className="section-label">💬 Testimonials</p>
          <h2 className="section-title" id="testimonials-title">
            What <span className="gradient-text">Students</span> Say
          </h2>
          <p className="section-subtitle">
            Real stories from students who recovered what mattered most with TraceIt.
          </p>
        </header>

        {/* Asymmetric 2-Column Layout: Spacious Live Proof Card + 2x2 Review Grid */}
        <div className="situations-grid">
          <article
            className="situations-lead-card"
            role="button"
            tabIndex={0}
            aria-label="Explore live campus recoveries and browse items"
            onClick={handleLeadClick}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleLeadClick();
              }
            }}
          >
            {/* Subtle radial radar watermark in calm center space */}
            <svg className="situations-lead-watermark" width="210" height="210" viewBox="0 0 210 210" fill="none" aria-hidden="true">
              <circle cx="130" cy="105" r="95" stroke="currentColor" strokeWidth="1" strokeDasharray="4 5" />
              <circle cx="130" cy="105" r="64" stroke="currentColor" strokeWidth="1" />
              <circle cx="130" cy="105" r="32" stroke="currentColor" strokeWidth="1" />
            </svg>

            <div className="situations-lead-card__top">
              <span className="situations-lead-card__badge">
                ★★★★★ Verified Campus Recoveries
              </span>

              <div className="situations-lead-metrics">
                <div>
                  <div className="situations-lead-metric__num">{proof.recoveryRate}%</div>
                  <div className="situations-lead-metric__lbl">Recovery Rate</div>
                </div>
                <div>
                  <div className="situations-lead-metric__num">{proof.resolvedCount}</div>
                  <div className="situations-lead-metric__lbl">Items Reunited</div>
                </div>
                <div>
                  <div className="situations-lead-metric__num">{proof.matchesCount}</div>
                  <div className="situations-lead-metric__lbl">Active Matches</div>
                </div>
              </div>
            </div>

            <div className="situations-lead-card__footer">
              <div>
                <p className="situations-lead-card__text">
                  Real students getting their belongings back fast.
                </p>
                <p className="situations-lead-card__sub">
                  Browse {proof.totalItems} campus reports &amp; verify ownership
                </p>
              </div>
              <span className="situations-lead-card__arrow" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </div>
          </article>

          <div className="situations-subgrid">
            {REVIEWS.map((rev) => (
              <article key={rev.id} className="situations-mini-card">
                <div className="situations-mini-card__top">
                  <div className="situations-mini-card__meta-row">
                    <span className="situations-mini-card__tag">{rev.tag}</span>
                    <span className="situations-mini-card__stars" aria-label="5 stars">
                      ★★★★★
                    </span>
                  </div>
                  <p className="situations-mini-card__quote">{rev.quote}</p>
                  <div className="situations-mini-card__author">
                    <div className="situations-mini-card__avatar" aria-hidden="true">
                      {rev.initial}
                    </div>
                    <div>
                      <div className="situations-mini-card__name">{rev.name}</div>
                      <div className="situations-mini-card__role">{rev.role}</div>
                    </div>
                  </div>
                </div>

                <div
                  className={`situations-mini-card__art ${
                    rev.fullArt ? 'situations-mini-card__art--full' : ''
                  }`}
                >
                  {rev.renderArt()}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
