/**
 * TraceIt — Dashboard Page Component
 * DashboardPage.jsx
 *
 * Balanced 2-column SaaS workspace featuring actionable KPI metrics,
 * live filterable report feed with counts, campus hotspots breakdown,
 * quick actions with clear sublabels, top smart matches preview,
 * and daily campus inspiration.
 */

import React, { useState, useEffect, useMemo } from 'react';
import { getStorageStats, getAllItems } from '../services/storage.js';
import { getAllMatches, matchLabel } from '../services/matching.js';
import { fetchQuote } from '../services/api.js';
import { getCategoryEmoji, getCategoryLabel, formatDate, truncate } from '../services/utils.js';

export default function DashboardPage({
  onNavigate,
  onViewDetail,
  itemsVersion,
  matchesCount = 0,
  matchThreshold = 30,
}) {
  const [feedFilter, setFeedFilter] = useState('all');
  const [quote, setQuote] = useState(null);
  const [loadingQuote, setLoadingQuote] = useState(true);

  const stats = useMemo(() => {
    void itemsVersion;
    return getStorageStats();
  }, [itemsVersion]);

  const allItems = useMemo(() => {
    void itemsVersion;
    return getAllItems().sort(
      (a, b) => new Date(b.createdAt || b.dateLost || b.dateFound) - new Date(a.createdAt || a.dateLost || a.dateFound)
    );
  }, [itemsVersion]);

  const urgentCount = useMemo(
    () => allItems.filter((item) => item.isUrgent && item.status !== 'resolved').length,
    [allItems]
  );

  const recoveryRate = useMemo(() => {
    if (!stats.total) return 0;
    return Math.round((stats.resolved / stats.total) * 100);
  }, [stats.resolved, stats.total]);

  const filteredAllCount = useMemo(() => ({
    all: allItems.length,
    lost: allItems.filter((item) => item.type === 'lost').length,
    found: allItems.filter((item) => item.type === 'found').length,
    urgent: urgentCount,
  }), [allItems, urgentCount]);

  const filteredFeed = useMemo(() => {
    let list = allItems;
    if (feedFilter === 'lost') {
      list = allItems.filter((item) => item.type === 'lost');
    } else if (feedFilter === 'found') {
      list = allItems.filter((item) => item.type === 'found');
    } else if (feedFilter === 'urgent') {
      list = allItems.filter((item) => item.isUrgent && item.status !== 'resolved');
    }
    return list.slice(0, 7);
  }, [allItems, feedFilter]);

  const topMatches = useMemo(() => {
    const lost = allItems.filter((item) => item.type === 'lost' && item.status !== 'resolved');
    const found = allItems.filter((item) => item.type === 'found' && item.status !== 'resolved');
    return getAllMatches(lost, found, matchThreshold).slice(0, 3);
  }, [allItems, matchThreshold]);

  const campusHotspots = useMemo(() => {
    const counts = new Map();
    for (const item of allItems) {
      const rawLoc = (item.locationLost || item.locationFound || '').trim();
      if (!rawLoc) continue;
      const normalized = rawLoc.split(',')[0].trim();
      if (!normalized) continue;
      counts.set(normalized, (counts.get(normalized) || 0) + 1);
    }
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
    const maxCount = sorted[0]?.[1] || 1;
    return sorted.map(([name, count]) => ({
      name,
      count,
      widthPct: Math.round((count / maxCount) * 100),
    }));
  }, [allItems]);

  useEffect(() => {
    let isMounted = true;

    fetchQuote()
      .then((data) => {
        if (isMounted) {
          setQuote(data);
          setLoadingQuote(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setQuote({
            content: 'Honesty is the first chapter in the book of wisdom.',
            author: 'Thomas Jefferson',
          });
          setLoadingQuote(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const feedTabs = [
    { id: 'all', label: 'All', count: filteredAllCount.all },
    { id: 'lost', label: 'Lost', count: filteredAllCount.lost },
    { id: 'found', label: 'Found', count: filteredAllCount.found },
    { id: 'urgent', label: 'Urgent', count: filteredAllCount.urgent },
  ];

  return (
    <div className="page-container">
      {/* Page Header */}
      <header className="page-header flex-between flex-wrap gap-4">
        <div>
          <h1>Dashboard</h1>
          <p>Live overview of campus lost reports, found items, and verified recoveries.</p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => onNavigate('report-lost')}
          >
            + Report Lost
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => onNavigate('report-found')}
          >
            + Report Found
          </button>
        </div>
      </header>

      {/* High-Priority Active Alert Banner */}
      {urgentCount > 0 && (
        <div className="alert-banner" role="alert">
          <div className="alert-banner__left">
            <span className="alert-banner__icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </span>
            <div>
              <strong className="alert-banner__title">
                {urgentCount} urgent report{urgentCount > 1 ? 's' : ''} require immediate review
              </strong>
              <span className="alert-banner__desc">
                Time-sensitive items such as student IDs, keys, or medication are open on campus.
              </span>
            </div>
          </div>
          <button
            type="button"
            className="btn btn--danger btn--sm"
            onClick={() => onNavigate('browse')}
          >
            Review Urgent
          </button>
        </div>
      )}

      {/* KPI Metrics */}
      <section aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="sr-only">Key Statistics</h2>
        <div className="kpi-grid">
          <button
            type="button"
            className="kpi-card kpi-card--link"
            onClick={() => onNavigate('browse')}
            aria-label={`Lost reports: ${stats.lostCount}. Open Browse Items`}
          >
            <div>
              <div className="kpi-card__label">Lost Reports</div>
              <div className="kpi-card__value" id="stat-lost">{stats.lostCount}</div>
              <div className="kpi-card__sub">
                {urgentCount > 0 ? `${urgentCount} marked urgent` : 'Open missing reports'}
              </div>
            </div>
            <span className="kpi-card__icon kpi-card__icon--danger" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </span>
          </button>

          <button
            type="button"
            className="kpi-card kpi-card--link"
            onClick={() => onNavigate('browse')}
            aria-label={`Found reports: ${stats.foundCount}. Open Browse Items`}
          >
            <div>
              <div className="kpi-card__label">Found Reports</div>
              <div className="kpi-card__value" id="stat-found">{stats.foundCount}</div>
              <div className="kpi-card__sub">Held &amp; awaiting claim</div>
            </div>
            <span className="kpi-card__icon kpi-card__icon--success" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
          </button>

          <button
            type="button"
            className="kpi-card kpi-card--link"
            onClick={() => onNavigate('matches')}
            aria-label={`Smart matches: ${matchesCount}. Open Smart Matches`}
          >
            <div>
              <div className="kpi-card__label">Smart Matches</div>
              <div className="kpi-card__value" id="stat-matches">{matchesCount}</div>
              <div className="kpi-card__sub">Auto-paired candidates</div>
            </div>
            <span className="kpi-card__icon kpi-card__icon--primary" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
          </button>

          <button
            type="button"
            className="kpi-card kpi-card--link"
            onClick={() => onNavigate('analytics')}
            aria-label={`Recovery rate ${recoveryRate}%, ${stats.resolved} of ${stats.total} reports resolved. Open Analytics`}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="kpi-card__label">Recovery Rate</div>
              <div className="kpi-card__value" id="stat-total">{recoveryRate}%</div>
              <div className="kpi-card__sub">
                {stats.resolved} of {stats.total} reports resolved
              </div>
              <div className="kpi-card__bar" aria-hidden="true">
                <div className="kpi-card__bar-fill" style={{ width: `${recoveryRate}%` }} />
              </div>
            </div>
            <span className="kpi-card__icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 20V10" />
                <path d="M12 20V4" />
                <path d="M6 20v-6" />
              </svg>
            </span>
          </button>
        </div>
      </section>

      {/* Main Two-Column Workspace */}
      <div className="dashboard-main-grid">
        {/* Left Main Column */}
        <div className="dashboard-stack">
          {/* Filterable Activity Feed */}
          <section className="pro-card" aria-labelledby="activity-title">
            <div className="pro-card__header">
              <div>
                <h2 id="activity-title" className="pro-card__title">Recent Activity</h2>
                <p className="pro-card__subtitle">
                  Select any report to inspect location notes or verify ownership.
                </p>
              </div>
              <div className="seg-tabs" role="tablist" aria-label="Filter recent activity">
                {feedTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={feedFilter === tab.id}
                    className={`seg-tab ${feedFilter === tab.id ? 'is-active' : ''}`}
                    onClick={() => setFeedFilter(tab.id)}
                  >
                    <span>{tab.label}</span>
                    <span className="seg-tab__count">{tab.count}</span>
                  </button>
                ))}
              </div>
            </div>

            <div id="activity-feed" className="feed-list" aria-live="polite">
              {filteredFeed.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '32px 16px', color: 'var(--clr-text-secondary)', fontSize: 'var(--text-sm)' }}>
                  {feedFilter === 'urgent'
                    ? 'No urgent open items right now.'
                    : 'No reports found for this filter.'}
                </div>
              ) : (
                filteredFeed.map((item) => {
                  const location = item.locationLost || item.locationFound || 'Campus';
                  const dateLabel = formatDate(item.dateLost || item.dateFound || item.createdAt);
                  const categoryLabel = getCategoryLabel(item.category);
                  const isUrgentActive = item.isUrgent && item.status !== 'resolved';
                  const hasReward = item.type === 'lost' && item.rewardAmount && item.status !== 'resolved';

                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="feed-row"
                      onClick={() => onViewDetail(item)}
                    >
                      <span className="feed-row__icon" aria-hidden="true">
                        {getCategoryEmoji(item.category)}
                      </span>
                      <div className="feed-row__body">
                        <div className="feed-row__title">{item.name}</div>
                        <div className="feed-row__meta">
                          {categoryLabel} · {truncate(location, 30)} · {dateLabel}
                        </div>
                      </div>
                      <div className="feed-row__badges">
                        {isUrgentActive && (
                          <span className="badge badge--lost">Urgent</span>
                        )}
                        {!isUrgentActive && hasReward && (
                          <span className="badge" style={{ background: 'var(--clr-warning-bg)', color: 'var(--clr-warning)' }}>
                            ₹{item.rewardAmount}
                          </span>
                        )}
                        {item.status === 'resolved' ? (
                          <span className="badge badge--resolved">Resolved</span>
                        ) : (
                          <span className={`badge badge--${item.type}`}>
                            {item.type === 'lost' ? 'Lost' : 'Found'}
                          </span>
                        )}
                        <span className="feed-row__arrow" aria-hidden="true">→</span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="feed-footer">
              <span className="text-xs text-muted">
                Showing {filteredFeed.length} of {filteredAllCount[feedFilter]} matching reports
              </span>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => onNavigate('browse')}
              >
                Browse full catalog →
              </button>
            </div>
          </section>

          {/* Campus Activity Hotspots */}
          {campusHotspots.length > 0 && (
            <section className="pro-card" aria-labelledby="hotspots-title">
              <div className="pro-card__header">
                <div>
                  <h2 id="hotspots-title" className="pro-card__title">Active Campus Hotspots</h2>
                  <p className="pro-card__subtitle">
                    Locations with the highest number of reported lost &amp; found items.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => onNavigate('analytics')}
                >
                  Open Analytics →
                </button>
              </div>

              <div className="hotspot-list">
                {campusHotspots.map((spot) => (
                  <div key={spot.name}>
                    <div className="hotspot-row__top">
                      <span className="hotspot-row__name">{spot.name}</span>
                      <span className="hotspot-row__count">
                        {spot.count} report{spot.count !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <div className="hotspot-row__bar" aria-hidden="true">
                      <div className="hotspot-row__fill" style={{ width: `${spot.widthPct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Sidebar Column */}
        <aside className="dashboard-stack">
          {/* Quick Actions */}
          <section className="pro-card" aria-labelledby="quick-actions-title">
            <div className="pro-card__header">
              <div>
                <h2 id="quick-actions-title" className="pro-card__title">Quick Actions</h2>
                <p className="pro-card__subtitle">Jump straight to common tasks.</p>
              </div>
            </div>
            <div className="pro-actions-grid">
              <button
                type="button"
                className="pro-action-btn"
                onClick={() => onNavigate('report-lost')}
              >
                <span className="pro-action-btn__icon pro-action-btn__icon--lost" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </span>
                <div>
                  <span className="pro-action-btn__label">Report Lost</span>
                  <span className="pro-action-btn__sub">File missing item</span>
                </div>
              </button>

              <button
                type="button"
                className="pro-action-btn"
                onClick={() => onNavigate('report-found')}
              >
                <span className="pro-action-btn__icon pro-action-btn__icon--found" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <div>
                  <span className="pro-action-btn__label">Report Found</span>
                  <span className="pro-action-btn__sub">Log found item</span>
                </div>
              </button>

              <button
                type="button"
                className="pro-action-btn"
                onClick={() => onNavigate('browse')}
              >
                <span className="pro-action-btn__icon pro-action-btn__icon--browse" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </span>
                <div>
                  <span className="pro-action-btn__label">Browse Catalog</span>
                  <span className="pro-action-btn__sub">Filter all reports</span>
                </div>
              </button>

              <button
                type="button"
                className="pro-action-btn"
                onClick={() => onNavigate('matches')}
              >
                <span className="pro-action-btn__icon pro-action-btn__icon--matches" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </span>
                <div>
                  <span className="pro-action-btn__label">Smart Matches</span>
                  <span className="pro-action-btn__sub">{matchesCount} auto-pairs</span>
                </div>
              </button>
            </div>
          </section>

          {/* Top Smart Matches Preview */}
          <section className="pro-card" aria-labelledby="top-matches-title">
            <div className="pro-card__header">
              <div>
                <h2 id="top-matches-title" className="pro-card__title">Top Smart Matches</h2>
                <p className="pro-card__subtitle">Highest-confidence lost &amp; found pairs.</p>
              </div>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => onNavigate('matches')}
              >
                View all
              </button>
            </div>

            {topMatches.length === 0 ? (
              <p className="text-xs text-muted" style={{ margin: 0, lineHeight: 'var(--lh-relaxed)' }}>
                No candidate matches above 20% right now. New reports are compared automatically.
              </p>
            ) : (
              <div className="feed-list">
                {topMatches.map((match) => {
                  const pct = Math.round(match.pct ?? 0);
                  const { label, color } = matchLabel(pct);
                  return (
                    <button
                      key={`${match.lostItem.id}-${match.foundItem.id}`}
                      type="button"
                      className="feed-row"
                      onClick={() => onViewDetail(match.foundItem)}
                    >
                      <div className="feed-row__body">
                        <div className="feed-row__title">{match.lostItem.name}</div>
                        <div className="feed-row__meta">
                          {label} · Found at {truncate(match.foundItem.locationFound || 'Campus', 22)}
                        </div>
                      </div>
                      <span
                        className="badge"
                        style={{
                          background: `${color}1a`,
                          color,
                          fontFamily: 'var(--font-mono)',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {pct}%
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Daily Inspiration Note */}
          <section className="note-card" aria-labelledby="quote-title">
            <div id="quote-title" className="note-card__eyebrow">Daily Campus Note</div>
            {loadingQuote ? (
              <p className="note-card__quote" style={{ margin: 0 }}>Loading quote…</p>
            ) : quote ? (
              <>
                <p className="note-card__quote">"{quote.content}"</p>
                {quote.author && (
                  <div className="note-card__author">— {quote.author}</div>
                )}
              </>
            ) : null}
          </section>
        </aside>
      </div>
    </div>
  );
}
