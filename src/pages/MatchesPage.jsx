/**
 * TraceIt — Matches Page Component
 * MatchesPage.jsx
 *
 * Clean Smart Matches explorer with slim confidence legend,
 * segmented minimum-score filter, searchable match cards,
 * and anti-fraud ownership verification trigger.
 */

import React, { useState, useMemo, useEffect } from 'react';
import MatchCard from '../components/MatchCard.jsx';
import { getAllMatches } from '../services/matching.js';

const SCORE_THRESHOLDS = [20, 40, 60, 80];

export default function MatchesPage({
  lostItems,
  foundItems,
  defaultThreshold = 30,
  onNavigate,
  onVerifyFoundItem,
}) {
  const [search, setSearch] = useState('');
  const [threshold, setThreshold] = useState(defaultThreshold);

  useEffect(() => {
    setThreshold(defaultThreshold);
  }, [defaultThreshold]);

  const thresholdOptions = useMemo(
    () => Array.from(new Set([...SCORE_THRESHOLDS, defaultThreshold])).sort((a, b) => a - b),
    [defaultThreshold]
  );
  const minThreshold = thresholdOptions[0] ?? 20;

  const matches = useMemo(() => {
    let all = getAllMatches(lostItems, foundItems, threshold);

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      all = all.filter(
        (m) =>
          m.lostItem.name?.toLowerCase().includes(q) ||
          m.foundItem.name?.toLowerCase().includes(q) ||
          m.lostItem.category?.toLowerCase().includes(q) ||
          m.lostItem.locationLost?.toLowerCase().includes(q) ||
          m.foundItem.locationFound?.toLowerCase().includes(q)
      );
    }

    return all;
  }, [lostItems, foundItems, threshold, search]);

  return (
    <div className="page-container">
      {/* Page Header */}
      <header className="page-header flex-between flex-wrap gap-4">
        <div>
          <h1>Smart Matches</h1>
          <p>Automated pairings between open lost and found reports ranked by shared attributes.</p>
        </div>
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={() => onNavigate('browse')}
        >
          Browse All Items
        </button>
      </header>

      {/* Slim Confidence Tier & Privacy Strip */}
      <div className="matches-info-strip" role="note" aria-label="Confidence scale and privacy policy">
        <div className="matches-tiers">
          <div className="matches-tier-item">
            <span className="score-legend__dot" style={{ background: '#10B981' }} />
            <span>
              Excellent <strong style={{ color: 'var(--clr-text-primary)' }}>80%+</strong>
            </span>
          </div>
          <div className="matches-tier-item">
            <span className="score-legend__dot" style={{ background: '#3B82F6' }} />
            <span>
              Good <strong style={{ color: 'var(--clr-text-primary)' }}>60%+</strong>
            </span>
          </div>
          <div className="matches-tier-item">
            <span className="score-legend__dot" style={{ background: '#F59E0B' }} />
            <span>
              Possible <strong style={{ color: 'var(--clr-text-primary)' }}>40%+</strong>
            </span>
          </div>
        </div>

        <span className="matches-privacy-pill">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span>Exact signal breakdown masked until ownership is verified</span>
        </span>
      </div>

      {/* Controls */}
      <div className="filter-bar mb-6" role="search" aria-label="Filter smart matches">
        <div className="search-bar flex-1" style={{ minWidth: '220px' }}>
          <span className="search-bar__icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </span>
          <input
            type="search"
            id="matches-search"
            placeholder="Filter matches by item name, category, or location…"
            aria-label="Filter matches"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              className="browse-clear-btn"
              aria-label="Clear match filter"
              onClick={() => setSearch('')}
            >
              ×
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-muted font-medium">Min score:</span>
          <div className="seg-tabs" role="group" aria-label="Minimum match score">
            {thresholdOptions.map((val) => (
              <button
                key={val}
                type="button"
                aria-pressed={threshold === val}
                className={`seg-tab ${threshold === val ? 'is-active' : ''}`}
                onClick={() => setThreshold(val)}
              >
                {val}%+
              </button>
            ))}
          </div>
        </div>

        <span
          id="match-count"
          className="badge badge--primary"
          aria-live="polite"
          style={{ fontFamily: 'var(--font-mono)', fontVariantNumeric: 'tabular-nums' }}
        >
          {matches.length} match{matches.length !== 1 ? 'es' : ''}
        </span>
      </div>

      {/* Matches Grid */}
      <section aria-label="Match results" aria-live="polite">
        {matches.length === 0 ? (
          <div className="pro-card" style={{ padding: '48px 24px', textAlign: 'center' }}>
            <div aria-hidden="true" style={{ marginBottom: '12px', color: 'var(--clr-text-tertiary)' }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto' }}>
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
            </div>
            <h3 className="empty-state__title">No matches at {threshold}%+</h3>
            <p className="empty-state__message" style={{ color: 'var(--clr-text-secondary)', marginBottom: '16px' }}>
              {threshold > minThreshold || search
                ? 'Try lowering the minimum score threshold or clearing your search filter.'
                : 'Matches appear automatically when lost and found reports share matching details.'}
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              {(threshold > minThreshold || search) && (
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => {
                    setThreshold(minThreshold);
                    setSearch('');
                  }}
                >
                  Reset Filters
                </button>
              )}
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => onNavigate('report-lost')}
              >
                Report an Item
              </button>
            </div>
          </div>
        ) : (
          <div id="matches-grid" className="matches-grid">
            {matches.map((m, idx) => (
              <MatchCard
                key={`${m.lostItem.id}-${m.foundItem.id}`}
                match={m}
                index={idx}
                onVerifyFound={onVerifyFoundItem}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
