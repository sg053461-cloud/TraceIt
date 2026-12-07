/**
 * TraceIt — Match Card Component
 * MatchCard.jsx
 *
 * Clean comparison card pairing a lost report with a found report.
 * Eliminates duplicate percentage labels and repetitive per-card alert boxes
 * while preserving ownership verification triggers and clarity.
 */

import React from 'react';
import { getCategoryLabel, formatDate } from '../services/utils.js';
import { matchLabel } from '../services/matching.js';

function MetaIcon({ kind }) {
  if (kind === 'category') {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    );
  }
  if (kind === 'location') {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    );
  }
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

export default function MatchCard({ match, index = 0, onVerifyFound, onNavigate }) {
  const { pct, lostItem, foundItem } = match;
  const { label: qualLabel, color: qualColor } = matchLabel(pct);

  return (
    <article
      className="match-card match-card--clean animate-slide-up"
      style={{ animationDelay: `${Math.min(index, 6) * 50}ms` }}
    >
      <div className="match-card__header">
        <div className="match-card__score-group">
          <div
            className="match-card__pct-badge"
            style={{
              background: `${qualColor}18`,
              color: qualColor,
              border: `1px solid ${qualColor}40`,
              fontFamily: 'var(--font-mono)',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <span>{pct}%</span>
          </div>
          <div className="match-card__score-text">
            <span className="match-card__score-title" style={{ color: qualColor }}>
              {qualLabel}
            </span>
            <span className="match-card__score-subtitle">Heuristic similarity score</span>
          </div>
        </div>

        <div className="match-card__meter-wrap" aria-hidden="true">
          <div className="progress-bar match-card__meter-bar">
            <div
              className="progress-bar__fill"
              style={{ width: `${pct}%`, background: qualColor }}
            />
          </div>
        </div>
      </div>

      <div className="match-card__items">
        {/* Lost Item Summary */}
        <div className="match-card__item">
          <div className="match-item-type-badge match-item-type-badge--lost">
            <span className="match-item-type-dot" />
            <span>Lost Report</span>
          </div>
          <h3 className="match-card__item-name">{lostItem.name}</h3>
          <div className="match-card__item-meta">
            <div className="match-meta-row">
              <span className="match-meta-icon"><MetaIcon kind="category" /></span>
              <span className="match-meta-text">{getCategoryLabel(lostItem.category)}</span>
            </div>
            {lostItem.locationLost && (
              <div className="match-meta-row">
                <span className="match-meta-icon"><MetaIcon kind="location" /></span>
                <span className="match-meta-text">{lostItem.locationLost}</span>
              </div>
            )}
            {lostItem.dateLost && (
              <div className="match-meta-row">
                <span className="match-meta-icon"><MetaIcon kind="date" /></span>
                <span className="match-meta-text">Lost {formatDate(lostItem.dateLost)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Connector */}
        <div className="match-card__connector" aria-hidden="true">
          <div className="match-card__connector-circle">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 16V4m0 0L3 8m4-4l4 4m10 4v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          </div>
          <span className="match-card__connector-label">MATCH</span>
        </div>

        {/* Found Item Summary */}
        <div className="match-card__item">
          <div className="match-item-type-badge match-item-type-badge--found">
            <span className="match-item-type-dot" />
            <span>Found Report</span>
          </div>
          <h3 className="match-card__item-name">{foundItem.name}</h3>
          <div className="match-card__item-meta">
            <div className="match-meta-row">
              <span className="match-meta-icon"><MetaIcon kind="category" /></span>
              <span className="match-meta-text">{getCategoryLabel(foundItem.category)}</span>
            </div>
            {foundItem.locationFound && (
              <div className="match-meta-row">
                <span className="match-meta-icon"><MetaIcon kind="location" /></span>
                <span className="match-meta-text">{foundItem.locationFound}</span>
              </div>
            )}
            {foundItem.dateFound && (
              <div className="match-meta-row">
                <span className="match-meta-icon"><MetaIcon kind="date" /></span>
                <span className="match-meta-text">Found {formatDate(foundItem.dateFound)}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="match-card__footer">
        <span className="match-card__footer-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          Details masked until verified
        </span>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => onNavigate('browse')}
          >
            Browse Items
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm btn-verify-match"
            onClick={() => onVerifyFound(foundItem)}
          >
            Verify Ownership →
          </button>
        </div>
      </div>
    </article>
  );
}
