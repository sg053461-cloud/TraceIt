/**
 * TraceIt — Interactive Fanned 5-Card Feature Showcase Deck
 * ShowcaseDeck.jsx
 *
 * Displays a symmetrical 5-card fanned arc highlighting TraceIt's core
 * campus Lost & Found modules backed by live localStorage & matching data.
 * Features dynamic ambient glow synced to the active card, floating
 * multiplayer-style cursor tags, and a minimal glassmorphic carousel pill.
 */

import React, { useState, useMemo } from 'react';
import {
  getLostItems,
  getFoundItems,
  getAllItems,
  getRecentItems,
  getStorageStats,
  getItemVerificationQuestions,
} from '../services/storage.js';
import { getAllMatches, matchLabel } from '../services/matching.js';
import { getCategoryEmoji, timeAgo, truncate } from '../services/utils.js';
import '../css/showcase-deck.css';

function LeftFloatingBadge() {
  return (
    <div className="showcase-floater showcase-floater--left" aria-hidden="true">
      <svg width="60" height="60" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="megaGrad" x1="8" y1="8" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A5B4FC" />
            <stop offset="1" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <circle cx="48" cy="14" r="6" fill="#FACC15" />
        <circle cx="56" cy="26" r="4" fill="#E2E8F0" />
        <g transform="rotate(-16 32 34)">
          <path d="M16 28L42 18V48L16 38V28Z" fill="url(#megaGrad)" stroke="rgba(255,255,255,0.48)" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="10" y="28" width="8" height="10" rx="3" fill="#312E81" />
          <rect x="17" y="38" width="6" height="12" rx="2.5" fill="#1E1B4B" />
        </g>
      </svg>
    </div>
  );
}

function RightFloatingBadge() {
  return (
    <div className="showcase-floater showcase-floater--right" aria-hidden="true">
      <svg width="62" height="62" viewBox="0 0 66 66" fill="none">
        <defs>
          <linearGradient id="winGrad" x1="10" y1="10" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop stopColor="#93C5FD" />
            <stop offset="1" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <g transform="rotate(10 33 33)">
          <rect x="10" y="12" width="42" height="34" rx="8" fill="url(#winGrad)" stroke="rgba(255,255,255,0.48)" strokeWidth="1.5" />
          <rect x="16" y="22" width="30" height="18" rx="4" fill="rgba(255,255,255,0.9)" />
          <circle cx="17" cy="17" r="1.8" fill="#F43F5E" />
          <circle cx="23" cy="17" r="1.8" fill="#FACC15" />
          <circle cx="29" cy="17" r="1.8" fill="#22C55E" />
        </g>
        <path d="M44 36L56 44L49 46L47 53L44 36Z" fill="#111827" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export default function ShowcaseDeck({ onNavigate }) {
  // Default to Card 3 ('Smart Matching') centered
  const [activeIndex, setActiveIndex] = useState(2);

  // Derive live campus insights directly from storage & matching services
  const live = useMemo(() => {
    const lostItems = getLostItems();
    const foundItems = getFoundItems();
    const allItems = getAllItems();
    const stats = getStorageStats();
    const recent = getRecentItems(1);
    const matches = getAllMatches(lostItems, foundItems, 20);

    const urgentCount = allItems.filter((i) => i.isUrgent && i.status !== 'resolved').length;
    const rewardCount = allItems.filter((i) => Number(i.rewardAmount) > 0 && i.status !== 'resolved').length;

    const latestItem = recent[0] || lostItems[0] || foundItems[0] || null;
    const topMatch = matches[0] || null;
    const topMatchInfo = topMatch ? matchLabel(topMatch.pct) : { label: 'Ready to Match' };

    const activeFound = foundItems.filter((i) => i.status !== 'resolved');
    const sampleFound = activeFound[0] || foundItems[0] || null;
    const sampleQuestions = sampleFound ? getItemVerificationQuestions(sampleFound) : [];
    const customQuestion = sampleQuestions.find((q) => !q.isDefault) || sampleQuestions[0] || null;

    const recoveryRate = stats.total > 0 ? Math.round((stats.resolved / stats.total) * 100) : 0;

    // Top 4 campus hotspots ranked by real item count
    const locMap = {};
    allItems.forEach((item) => {
      const loc = (item.locationLost || item.locationFound || '').trim();
      if (loc) locMap[loc] = (locMap[loc] || 0) + 1;
    });
    const sortedHotspots = Object.entries(locMap)
      .map(([location, count]) => ({ location, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);
    const maxLoc = sortedHotspots[0]?.count || 1;
    const hotspots = (sortedHotspots.length > 0
      ? sortedHotspots
      : [
          { location: 'Library', count: 3 },
          { location: 'Turing', count: 2 },
          { location: 'Dice Lab', count: 2 },
          { location: 'Sports', count: 1 },
        ]
    ).map((h) => ({
      short: h.location.split(' ')[0].slice(0, 5),
      pct: `${Math.max(28, Math.round((h.count / maxLoc) * 100))}%`,
      count: h.count,
    }));

    return {
      stats,
      matchesCount: matches.length,
      urgentCount,
      rewardCount,
      latestItem,
      topMatch,
      topMatchInfo,
      protectedCount: activeFound.length || foundItems.length,
      sampleQuestionText: customQuestion?.question || 'Brand, color & unique markings',
      recoveryRate,
      hotspots,
    };
  }, []);

  const cards = useMemo(() => [
    {
      id: 'quick-report',
      title: 'Quick Report',
      subtitle: 'Log lost or found in <60s',
      ctaLabel: 'Report',
      route: 'report-lost',
      themeClass: 'showcase-card--indigo',
      glowKey: 'indigo',
      renderVisual: (isActive) => (
        <div className="showcase-ui-mock">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span className="showcase-ui-pill showcase-ui-pill--coral">
              ● {live.urgentCount > 0 ? `${live.urgentCount} Urgent` : 'Fast Intake'}
            </span>
            <span className="showcase-ui-pill showcase-ui-pill--lime">
              {live.rewardCount > 0 ? `${live.rewardCount} Rewards` : '<60s Form'}
            </span>
          </div>
          <div
            style={{
              padding: '10px',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px dashed rgba(255,255,255,0.24)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              marginBottom: '10px',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EDE9FE" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="3" />
              <circle cx="8.5" cy="10.5" r="1.5" />
              <path d="m21 15-4.5-4.5L7 19" />
            </svg>
            <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.9)', fontWeight: 600 }}>
              Photo Upload &amp; Auto-Match
            </span>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              className="showcase-mini-action showcase-mini-action--lost"
              tabIndex={isActive ? 0 : -1}
              onClick={(e) => {
                e.stopPropagation();
                if (onNavigate) onNavigate('report-lost');
              }}
            >
              + Lost Item
            </button>
            <button
              type="button"
              className="showcase-mini-action showcase-mini-action--found"
              tabIndex={isActive ? 0 : -1}
              onClick={(e) => {
                e.stopPropagation();
                if (onNavigate) onNavigate('report-found');
              }}
            >
              + Found Item
            </button>
          </div>
        </div>
      ),
    },
    {
      id: 'live-browse',
      title: 'Live Browse',
      subtitle: 'Filter campus items fast',
      ctaLabel: 'Browse',
      route: 'browse',
      themeClass: 'showcase-card--coral',
      glowKey: 'coral',
      renderVisual: () => {
        const item = live.latestItem;
        const itemEmoji = item ? getCategoryEmoji(item.category) : '🎧';
        const itemTitle = item ? truncate(item.name, 22) : 'Campus Listings';
        const itemLoc = item ? (item.locationLost || item.locationFound || 'Campus') : 'All Locations';
        const itemTime = item?.createdAt ? timeAgo(item.createdAt) : 'Live';

        return (
          <div className="showcase-ui-mock">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '7px 10px',
                borderRadius: '10px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.12)',
                marginBottom: '10px',
                fontSize: '11px',
                color: 'rgba(255,255,255,0.9)',
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <span>{live.stats.active} active campus items</span>
            </div>
            <div style={{ display: 'flex', gap: '6px', marginBottom: '10px', flexWrap: 'wrap' }}>
              <span className="showcase-ui-pill showcase-ui-pill--mint">Found · {live.stats.foundCount}</span>
              <span className="showcase-ui-pill showcase-ui-pill--coral">Lost · {live.stats.lostCount}</span>
            </div>
            <div
              style={{
                padding: '9px 10px',
                borderRadius: '11px',
                background: 'rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: 'center',
                gap: '9px',
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '9px',
                  background: 'rgba(255,255,255,0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '15px',
                  flexShrink: 0,
                }}
              >
                {itemEmoji}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '11px', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {itemTitle}
                </div>
                <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.74)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {itemLoc} · {itemTime}
                </div>
              </div>
            </div>
          </div>
        );
      },
    },
    {
      id: 'smart-matching',
      title: 'Smart Matching',
      subtitle: 'Auto-scored JS engine',
      ctaLabel: 'Explore',
      route: 'matches',
      themeClass: 'showcase-card--teal',
      glowKey: 'teal',
      renderVisual: () => {
        const m = live.topMatch;
        const pct = m ? m.pct : 94;
        const pairName = m ? truncate(m.lostItem?.name || 'Matched Item', 21) : 'Lost ↔ Found Pair';
        const bd = m?.breakdown || {};
        const bars = [
          { label: 'Category', pts: `+${bd.category ?? 30}`, pct: `${Math.min(100, Math.round(((bd.category ?? 30) / 30) * 100))}%` },
          { label: 'Brand & Color', pts: `+${(bd.brand ?? 25) + (bd.color ?? 15)}`, pct: `${Math.min(100, Math.round((((bd.brand ?? 25) + (bd.color ?? 15)) / 40) * 100))}%` },
          { label: 'Campus Location', pts: `+${bd.location ?? 20}`, pct: `${Math.min(100, Math.round(((bd.location ?? 20) / 20) * 100))}%` },
        ];

        return (
          <div className="showcase-ui-mock">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #67E8F9, #06B6D4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '13px',
                    color: '#082F49',
                    boxShadow: '0 6px 16px rgba(34, 211, 238, 0.30)',
                    flexShrink: 0,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {pct}%
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {live.topMatchInfo.label}
                  </div>
                  <div style={{ fontSize: '10px', color: '#A5F3FC', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {pairName}
                  </div>
                </div>
              </div>
              <span className="showcase-ui-pill showcase-ui-pill--lime">
                {live.matchesCount} Live
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
              {bars.map((row) => (
                <div key={row.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', marginBottom: '3px', color: 'rgba(255,255,255,0.86)' }}>
                    <span>{row.label}</span>
                    <span style={{ fontWeight: 700, color: '#A5F3FC' }}>{row.pts}</span>
                  </div>
                  <div style={{ height: '5px', borderRadius: '9999px', background: 'rgba(255,255,255,0.14)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: row.pct,
                        height: '100%',
                        borderRadius: '9999px',
                        background: 'linear-gradient(90deg, #67E8F9, #FACC15)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      },
    },
    {
      id: 'claim-shield',
      title: 'Claim Shield',
      subtitle: 'Anti-fraud owner verification',
      ctaLabel: 'Verify',
      route: 'browse',
      themeClass: 'showcase-card--emerald',
      glowKey: 'emerald',
      renderVisual: () => (
        <div className="showcase-ui-mock">
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '10px' }}>
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.14)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px',
                flexShrink: 0,
              }}
            >
              🛡️
            </div>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700 }}>{live.protectedCount} Items Protected</div>
              <div style={{ fontSize: '10px', color: '#A7F3D0' }}>Photos Locked Until Verified</div>
            </div>
          </div>
          <div
            style={{
              padding: '8px 10px',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              fontSize: '10px',
              color: 'rgba(255,255,255,0.88)',
              marginBottom: '8px',
              lineHeight: 1.35,
            }}
          >
            &ldquo;{truncate(live.sampleQuestionText, 48)}&rdquo;
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="showcase-ui-pill showcase-ui-pill--mint">✓ 3 Attempts Max</span>
            <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.74)' }}>Anti-Fraud</span>
          </div>
        </div>
      ),
    },
    {
      id: 'campus-insights',
      title: 'Campus Insights',
      subtitle: 'Hotspots & recovery metrics',
      ctaLabel: 'Analytics',
      route: 'analytics',
      themeClass: 'showcase-card--royal',
      glowKey: 'royal',
      renderVisual: () => (
        <div className="showcase-ui-mock">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 800, lineHeight: 1.1, fontVariantNumeric: 'tabular-nums' }}>
                {live.recoveryRate}%
              </div>
              <div style={{ fontSize: '10px', color: '#BFDBFE' }}>
                {live.stats.resolved} of {live.stats.total} Resolved
              </div>
            </div>
            <span className="showcase-ui-pill showcase-ui-pill--mint">Live</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '66px', paddingTop: '6px' }}>
            {live.hotspots.map((bar) => (
              <div
                key={bar.short}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  height: '100%',
                  justifyContent: 'flex-end',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: bar.pct,
                    borderRadius: '6px 6px 3px 3px',
                    background: 'linear-gradient(180deg, #DBEAFE 0%, #60A5FA 100%)',
                  }}
                />
                <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.82)' }}>{bar.short}</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ], [live, onNavigate]);

  const getSlotOffset = (idx) => {
    let diff = idx - activeIndex;
    if (diff > 2) diff -= cards.length;
    if (diff < -2) diff += cards.length;
    return diff;
  };

  const stepDeck = (delta) => {
    setActiveIndex((prev) => (prev + delta + cards.length) % cards.length);
  };

  const handleCardClick = (idx, slot, route) => {
    if (slot === 0) {
      if (onNavigate) onNavigate(route);
    } else {
      setActiveIndex(idx);
    }
  };

  const handleCardKeyDown = (e, idx, slot, route) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepDeck(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepDeck(-1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick(idx, slot, route);
    }
  };

  const activeCard = cards[activeIndex];

  return (
    <section
      id="features"
      className="showcase-deck-section"
      aria-label="TraceIt core features showcase"
    >
      {/* Dynamic soft radial ambient glow synced to the active center card */}
      <div
        className="showcase-ambient-glow"
        data-glow={activeCard.glowKey}
        aria-hidden="true"
      />

      {/* Subtle multiplayer-style floating cursor tags in flanking negative space */}
      <div className="showcase-cursor-tag showcase-cursor-tag--left" aria-hidden="true">
        <span className="showcase-cursor-pill showcase-cursor-pill--teal">
          98% Match
        </span>
        <svg className="showcase-cursor-arrow showcase-cursor-arrow--left" width="14" height="14" viewBox="0 0 16 16" fill="none">
          <path d="M14 2L2 6.5L7.2 8.8L9.5 14L14 2Z" fill="#2DD4BF" />
        </svg>
      </div>

      <div className="showcase-cursor-tag showcase-cursor-tag--right" aria-hidden="true">
        <svg className="showcase-cursor-arrow showcase-cursor-arrow--right" width="14" height="14" viewBox="0 0 16 16" fill="none">
          <path d="M2 2L14 6.5L8.8 8.8L6.5 14L2 2Z" fill="#FB7185" />
        </svg>
        <span className="showcase-cursor-pill showcase-cursor-pill--coral">
          ID Found
        </span>
      </div>

      <div className="showcase-deck-stage">
        {cards.map((card, idx) => {
          const slot = getSlotOffset(idx);
          const isActive = slot === 0;

          return (
            <article
              key={card.id}
              className={`showcase-card ${card.themeClass}`}
              data-slot={slot}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              aria-label={`${card.title}: ${card.subtitle}${isActive ? `. Activate to open ${card.ctaLabel}` : '. Click to bring to center'}`}
              onClick={() => handleCardClick(idx, slot, card.route)}
              onKeyDown={(e) => handleCardKeyDown(e, idx, slot, card.route)}
            >
              {slot === -1 && <LeftFloatingBadge />}
              {slot === 1 && <RightFloatingBadge />}

              <div className="showcase-card__clip">
                <div className="showcase-card__header">
                  <div className="showcase-card__titles">
                    <h3 className="showcase-card__title">{card.title}</h3>
                    <p className="showcase-card__subtitle">{card.subtitle}</p>
                  </div>

                  <button
                    type="button"
                    className="showcase-card__cta"
                    tabIndex={isActive ? 0 : -1}
                    aria-label={`${card.ctaLabel} ${card.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onNavigate) onNavigate(card.route);
                    }}
                  >
                    <span>{card.ctaLabel}</span>
                    <span className="showcase-card__cta-badge" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="8 7 17 7 17 16" />
                      </svg>
                    </span>
                  </button>
                </div>

                <div className="showcase-card__visual">
                  {card.renderVisual(isActive)}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Minimal Glassmorphic Carousel Control Pill */}
      <div className="showcase-deck-controls" aria-label="Showcase deck navigation">
        <button
          type="button"
          className="showcase-deck-nav-btn"
          aria-label="Previous module"
          onClick={() => stepDeck(-1)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div className="showcase-deck-dots" role="tablist" aria-label="Select module">
          {cards.map((card, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={card.title}
                title={card.title}
                className={`showcase-deck-dot ${selected ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              />
            );
          })}
        </div>

        <button
          type="button"
          className="showcase-deck-nav-btn"
          aria-label="Next module"
          onClick={() => stepDeck(1)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
