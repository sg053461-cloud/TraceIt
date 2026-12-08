/**
 * TraceIt — 2026 Bento-Grid Dashboard Page
 * DashboardPage.jsx
 *
 * 12-column Bento layout with Recent Activity (8-col), Top Smart Matches (4-col),
 * Campus Insights & Recovery (4-col), Quick Actions w/ Claim Shield toggle (4-col),
 * and Active Campus Hotspots w/ dot stepper (4-col). No Item Quick Preview here.
 */

import React, { useState, useMemo } from 'react';
import {
  getStorageStats,
  getAllItems,
  getSettings,
  saveSettings,
} from '../services/storage.js';
import { getAllMatches, matchLabel } from '../services/matching.js';
import { getCategoryEmoji, formatDate, truncate } from '../services/utils.js';

export default function DashboardPage({
  onNavigate,
  onViewDetail,
  itemsVersion,
  matchesCount = 0,
}) {
  const [feedFilter, setFeedFilter] = useState('all');
  const [autoVerify, setAutoVerify] = useState(() => Boolean(getSettings()?.notificationsEnabled ?? true));
  const [hotspotIdx, setHotspotIdx] = useState(0);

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

  const counts = useMemo(
    () => ({
      all: allItems.length,
      lost: allItems.filter((item) => item.type === 'lost').length,
      found: allItems.filter((item) => item.type === 'found').length,
      urgent: urgentCount,
    }),
    [allItems, urgentCount]
  );

  const filteredFeed = useMemo(() => {
    let list = allItems;
    if (feedFilter === 'lost') {
      list = allItems.filter((item) => item.type === 'lost');
    } else if (feedFilter === 'found') {
      list = allItems.filter((item) => item.type === 'found');
    } else if (feedFilter === 'urgent') {
      list = allItems.filter((item) => item.isUrgent && item.status !== 'resolved');
    }
    return list.slice(0, 5);
  }, [allItems, feedFilter]);

  const topMatches = useMemo(() => {
    const lost = allItems.filter((item) => item.type === 'lost' && item.status !== 'resolved');
    const found = allItems.filter((item) => item.type === 'found' && item.status !== 'resolved');
    return getAllMatches(lost, found, 20).slice(0, 3);
  }, [allItems]);

  const campusHotspots = useMemo(() => {
    const map = new Map();
    for (const item of allItems) {
      const rawLoc = (item.locationLost || item.locationFound || '').trim();
      if (!rawLoc) continue;
      const zone = rawLoc.split(',')[0].trim();
      if (!zone) continue;
      map.set(zone, (map.get(zone) || 0) + 1);
    }
    const sorted = Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
    const max = sorted[0]?.[1] || 1;
    return sorted.map(([name, count]) => ({
      name,
      count,
      widthPct: Math.round((count / max) * 100),
    }));
  }, [allItems]);

  const handleToggleAutoVerify = () => {
    const next = !autoVerify;
    setAutoVerify(next);
    saveSettings({ notificationsEnabled: next });
  };

  const feedTabs = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'lost', label: 'Lost', count: counts.lost },
    { id: 'found', label: 'Found', count: counts.found },
    { id: 'urgent', label: 'Urgent', count: counts.urgent },
  ];

  return (
    <div className="bento-shell">
      <div className="bento-grid">
        {/* ── Top-Left (8 cols): Recent Activity ──────────────── */}
        <section
          className="bento-card bento-span-8"
          style={{ '--bento-delay': '0ms' }}
          aria-labelledby="recent-activity-title"
        >
          <div className="bento-card__header">
            <div>
              <div className="flex items-center gap-2">
                <span className="bento-live-dot" aria-hidden="true" />
                <h1 id="recent-activity-title" className="bento-card__title">
                  Recent Activity
                </h1>
              </div>
              <p className="bento-card__sub">
                Live campus lost &amp; found feed. Select any entry to inspect details.
              </p>
            </div>

            <div className="bento-pills" role="tablist" aria-label="Filter recent reports">
              {feedTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={feedFilter === tab.id}
                  className={`bento-pill ${feedFilter === tab.id ? 'is-active' : ''}`}
                  onClick={() => setFeedFilter(tab.id)}
                >
                  <span>{tab.label}</span>
                  <span className="bento-pill__num">{tab.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div id="activity-feed" className="bento-list" aria-live="polite">
            {filteredFeed.length === 0 ? (
              <div style={{ padding: '40px 16px', textAlign: 'center', color: 'var(--clr-text-secondary)', fontSize: 'var(--text-sm)' }}>
                No reports match this filter yet.
              </div>
            ) : (
              filteredFeed.map((item, idx) => {
                const location = item.locationLost || item.locationFound || 'Campus';
                const dateLabel = formatDate(item.dateLost || item.dateFound || item.createdAt);
                const isUrgentActive = item.isUrgent && item.status !== 'resolved';

                return (
                  <button
                    key={item.id}
                    type="button"
                    className="bento-row"
                    style={{ '--row-delay': `${idx * 35}ms` }}
                    onClick={() => onViewDetail(item)}
                  >
                    <span className="bento-row__icon" aria-hidden="true">
                      {getCategoryEmoji(item.category)}
                    </span>
                    <div className="bento-row__body">
                      <div className="bento-row__title">{item.name}</div>
                      <div className="bento-row__meta">
                        {truncate(location, 34)} · <span className="bento-mono">{dateLabel}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {isUrgentActive && (
                        <span className="badge badge--lost">Urgent</span>
                      )}
                      {item.status === 'resolved' ? (
                        <span className="badge badge--resolved">Resolved</span>
                      ) : (
                        <span className={`badge badge--${item.type}`}>
                          {item.type === 'lost' ? 'Lost' : 'Found'}
                        </span>
                      )}
                      <svg className="bento-row__chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <div className="bento-card__footer">
            <button
              type="button"
              className="bento-btn-violet"
              onClick={() => onNavigate('report-lost')}
            >
              + Report Lost
            </button>
            <button
              type="button"
              className="bento-btn-outline"
              onClick={() => onNavigate('browse')}
            >
              View Full Catalog →
            </button>
          </div>
        </section>

        {/* ── Top-Right (4 cols): Top Smart Matches ─────────── */}
        <section
          className="bento-card bento-span-4"
          style={{ '--bento-delay': '45ms' }}
          aria-labelledby="smart-matches-title"
        >
          <div className="bento-card__header">
            <div>
              <h2 id="smart-matches-title" className="bento-card__title">
                Top Smart Matches
              </h2>
              <p className="bento-card__sub">
                Auto-scored ({matchesCount} active)
              </p>
            </div>
            <button
              type="button"
              className="bento-btn-outline"
              style={{ padding: '6px 12px', fontSize: '12px' }}
              onClick={() => onNavigate('matches')}
            >
              View All
            </button>
          </div>

          <div className="bento-list">
            {topMatches.length === 0 ? (
              <p className="bento-card__sub" style={{ margin: 'auto 0', textAlign: 'center' }}>
                No candidate matches above 20% right now.
              </p>
            ) : (
              topMatches.map((match, idx) => {
                const pct = Math.round(match.pct ?? 0);
                const { color } = matchLabel(pct);
                return (
                  <button
                    key={`${match.lostItem.id}-${match.foundItem.id}`}
                    type="button"
                    className={`bento-match-row ${idx === 0 ? 'is-top' : ''}`}
                    onClick={() => onViewDetail(match.foundItem)}
                  >
                    <span className="bento-row__icon" aria-hidden="true">
                      {getCategoryEmoji(match.lostItem.category)}
                    </span>
                    <div className="bento-row__body">
                      <div className="bento-row__title">{match.lostItem.name}</div>
                      <div className="bento-row__meta">
                        {truncate(match.foundItem.locationFound || 'Campus', 26)}
                      </div>
                    </div>
                    <span
                      className="bento-match-score"
                      style={{
                        background: `${color}1c`,
                        color,
                      }}
                    >
                      {pct}%
                    </span>
                    <div className="bento-match-meter" aria-hidden="true">
                      <div
                        className="bento-match-meter__fill"
                        style={{ width: `${pct}%`, background: color }}
                      />
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <div className="bento-card__footer" style={{ borderTop: 'none', paddingTop: '12px' }}>
            <button
              type="button"
              className="bento-btn-dark"
              style={{ width: '100%' }}
              onClick={() => onNavigate('matches')}
            >
              View All Matches →
            </button>
          </div>
        </section>

        {/* ── Bottom-Left (4 cols): Campus Insights & Recovery ─ */}
        <section
          className="bento-card bento-span-4"
          style={{ '--bento-delay': '90ms' }}
          aria-labelledby="insights-title"
        >
          <div className="bento-card__header">
            <div>
              <h2 id="insights-title" className="bento-card__title">
                Campus Insights &amp; Recovery
              </h2>
              <p className="bento-card__sub">Live campus return performance</p>
            </div>
          </div>

          <div className="bento-metric-grid">
            <div className="bento-metric-tile">
              <div className="bento-metric-tile__label">
                <span className="bento-metric-dot" style={{ background: '#EF4444' }} aria-hidden="true" />
                <span>Lost Reports</span>
              </div>
              <div className="bento-metric-tile__val" id="stat-lost">{stats.lostCount}</div>
            </div>
            <div className="bento-metric-tile">
              <div className="bento-metric-tile__label">
                <span className="bento-metric-dot" style={{ background: '#10B981' }} aria-hidden="true" />
                <span>Found Reports</span>
              </div>
              <div className="bento-metric-tile__val" id="stat-found">{stats.foundCount}</div>
            </div>
            <div className="bento-metric-tile">
              <div className="bento-metric-tile__label">
                <span className="bento-metric-dot" style={{ background: '#6366F1' }} aria-hidden="true" />
                <span>Recovery Rate</span>
              </div>
              <div className="bento-metric-tile__val" id="stat-total">{recoveryRate}%</div>
            </div>
          </div>

          <div style={{ marginTop: 'auto' }}>
            <div className="flex-between mb-2" style={{ fontSize: '12px' }}>
              <span style={{ color: 'var(--clr-text-secondary)' }}>Returned to owners</span>
              <span className="bento-mono" style={{ fontWeight: 600 }}>
                {stats.resolved} / {stats.total}
              </span>
            </div>
            <div className="bento-progress-track" aria-hidden="true">
              <div className="bento-progress-fill" style={{ width: `${recoveryRate}%` }} />
            </div>
          </div>
        </section>

        {/* ── Bottom-Middle (4 cols): Quick Actions & Claim Shield ─ */}
        <section
          className="bento-card bento-span-4"
          style={{ '--bento-delay': '135ms' }}
          aria-labelledby="quick-actions-title"
        >
          <div className="bento-card__header">
            <div>
              <h2 id="quick-actions-title" className="bento-card__title">
                Quick Actions
              </h2>
              <p className="bento-card__sub">Instant filing &amp; claim protection</p>
            </div>
            <span className="badge badge--primary">Claim Shield</span>
          </div>

          <div className={`bento-shield-box ${autoVerify ? 'is-enabled' : ''}`}>
            <div className="flex items-center gap-3" style={{ minWidth: 0 }}>
              <span className="bento-shield-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--clr-text-primary)' }}>
                  Auto-Verify Matches
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--clr-text-secondary)', marginTop: '2px' }}>
                  {autoVerify ? 'Mask photos & challenge claims' : 'Challenge prompts paused'}
                </div>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={autoVerify}
              aria-label="Toggle Auto-Verify Matches"
              className={`bento-switch ${autoVerify ? 'is-on' : ''}`}
              onClick={handleToggleAutoVerify}
            >
              <span className="bento-switch__thumb" />
            </button>
          </div>

          <button
            type="button"
            className="bento-btn-dark"
            style={{ width: '100%' }}
            onClick={() => onNavigate('report-found')}
          >
            + Report Found
          </button>
        </section>

        {/* ── Bottom-Right (4 cols): Active Campus Hotspots ─── */}
        <section
          className="bento-card bento-span-4"
          style={{ '--bento-delay': '180ms' }}
          aria-labelledby="hotspots-title"
        >
          <div className="bento-card__header">
            <div>
              <h2 id="hotspots-title" className="bento-card__title">
                Active Campus Hotspots
              </h2>
              <p className="bento-card__sub">Frequent lost &amp; found zones</p>
            </div>
            <button
              type="button"
              className="bento-btn-outline"
              style={{ padding: '5px 10px', fontSize: '11.5px' }}
              onClick={() => onNavigate('analytics')}
            >
              Insights
            </button>
          </div>

          <div className="bento-list">
            {campusHotspots.length === 0 ? (
              <p className="bento-card__sub">No campus location data recorded yet.</p>
            ) : (
              campusHotspots.map((spot, idx) => {
                const isSelected = idx === hotspotIdx;
                return (
                  <button
                    key={spot.name}
                    type="button"
                    className={`bento-match-row ${isSelected ? 'is-top' : ''}`}
                    onClick={() => setHotspotIdx(idx)}
                  >
                    <div className="bento-row__body">
                      <div className="bento-row__title">{spot.name}</div>
                    </div>
                    <span className="bento-mono" style={{ fontSize: '12px', fontWeight: 600, color: 'var(--clr-text-secondary)' }}>
                      {spot.count} report{spot.count !== 1 ? 's' : ''}
                    </span>
                    <div className="bento-match-meter" aria-hidden="true">
                      <div
                        className="bento-match-meter__fill"
                        style={{
                          width: `${spot.widthPct}%`,
                          background: isSelected ? '#6366F1' : 'rgba(99, 102, 241, 0.45)',
                        }}
                      />
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {campusHotspots.length > 0 && (
            <div className="bento-stepper" role="tablist" aria-label="Step through campus hotspots">
              {campusHotspots.slice(0, 3).map((spot, idx) => {
                const active = idx === hotspotIdx;
                return (
                  <button
                    key={spot.name}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`${spot.name}: ${spot.count} reports`}
                    className={`bento-stepper__dot ${active ? 'is-active' : ''}`}
                    onClick={() => setHotspotIdx(idx)}
                  >
                    {active ? idx + 1 : ''}
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
