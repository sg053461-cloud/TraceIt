/**
 * TraceIt — Item Card Component
 * ItemCard.jsx
 *
 * Clean, high-clarity item card for campus catalog grids.
 * Preserves anti-fraud image blur, claim lock timers, urgent/reward signals,
 * custody location, and keyboard accessibility without duplicate clutter.
 */

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import {
  getCategoryEmoji,
  getCategoryLabel,
  formatDate,
  truncate,
  getCustodyAuthority,
} from '../services/utils.js';
import { getClaimState } from '../services/storage.js';

export default function ItemCard({ item, onClick }) {
  const { user } = useAuth();
  const claimantId = user?.id || user?.email || 'guest';
  const [, setTick] = useState(0);
  const isLost = item.type === 'lost';

  // Verification questions and cooldown timers apply to found items only
  const claim = isLost ? null : getClaimState(item.id, claimantId);
  const lockMM = claim ? String(Math.floor(claim.remainingMs / 60000)).padStart(2, '0') : '00';
  const lockSS = claim ? String(Math.floor(claim.remainingMs / 1000) % 60).padStart(2, '0') : '00';

  const timerRunning = Boolean(claim && claim.locked);
  useEffect(() => {
    if (!timerRunning) return undefined;
    const t = setInterval(() => setTick((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, [timerRunning]);

  const isResolved = item.status === 'resolved';
  const isUrgent = Boolean(item.isUrgent) && !isResolved;
  const hasReward = isLost && Boolean(item.rewardAmount) && !isResolved;
  const dateVal = item.dateLost || item.dateFound || '';
  const locVal = item.locationLost || item.locationFound || '';
  const tipsCount = item.tips ? item.tips.length : 0;

  const custodyAuth =
    !isLost && item.custodyMode === 'authority' && item.custodyAuthority
      ? getCustodyAuthority(item.custodyAuthority)
      : null;

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(item);
    }
  };

  return (
    <article
      className={`item-card item-card--clean animate-fade-in ${isUrgent ? 'item-card--urgent' : ''}`}
      data-id={item.id}
      data-type={item.type}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${item.name}${isUrgent ? ' (Urgent Priority)' : ''}`}
      onClick={() => onClick(item)}
      onKeyDown={handleKeyDown}
    >
      {/* Clean Media Header */}
      <div className="item-card__media">
        {item.image ? (
          <img
            className="item-card__image"
            src={item.image}
            alt={item.name}
            loading="lazy"
            style={
              !isResolved
                ? { filter: 'blur(10px) brightness(0.75)', transform: 'scale(1.06)' }
                : undefined
            }
          />
        ) : (
          <div className="item-card__image-placeholder" aria-hidden="true">
            {getCategoryEmoji(item.category)}
          </div>
        )}

        {/* Top Corner Badges (Max 2: Report Type + Optional Urgent/Reward) */}
        <div className="item-card__overlay-badges">
          <span className={`badge badge--${item.type} badge--dot`}>
            {isLost ? 'Lost' : 'Found'}
          </span>

          <div className="flex items-center gap-1">
            {isUrgent && (
              <span className="badge badge--lost">Urgent</span>
            )}
            {hasReward && (
              <span
                className="badge"
                style={{
                  background: '#f59e0b',
                  color: '#ffffff',
                }}
              >
                ₹{item.rewardAmount} Reward
              </span>
            )}
            {isResolved && (
              <span className="badge badge--resolved">Resolved</span>
            )}
          </div>
        </div>

        {/* Concise Protection / Cooldown Pill */}
        {!isResolved && (
          <div className="item-card__protection-pill">
            {claim?.blocked ? (
              <span
                role="status"
                className="item-card__protection-tag"
                style={{ background: 'rgba(220, 38, 38, 0.88)' }}
              >
                Claim Blocked
              </span>
            ) : claim?.locked ? (
              <span
                role="timer"
                aria-live="off"
                aria-label={`Try again in ${lockMM} minutes ${lockSS} seconds`}
                className="item-card__protection-tag"
                style={{
                  background: 'rgba(180, 83, 9, 0.9)',
                  fontFamily: 'var(--font-mono)',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                Cooldown {lockMM}:{lockSS}
              </span>
            ) : (
              <span className="item-card__protection-tag">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                {isLost ? 'Protected' : 'Verify to Claim'}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="item-card__body">
        <h3 className="item-card__clean-title" title={item.name}>
          {item.name}
        </h3>

        <div className="item-card__clean-meta">
          <div className="item-card__meta-line">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flexShrink: 0 }}>
              <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
              <line x1="7" y1="7" x2="7.01" y2="7" />
            </svg>
            <span>{getCategoryLabel(item.category)}</span>
          </div>

          {locVal && (
            <div className="item-card__meta-line">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flexShrink: 0 }}>
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{truncate(locVal, 34)}</span>
            </div>
          )}

          {(dateVal || tipsCount > 0) && (
            <div className="item-card__meta-line">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flexShrink: 0 }}>
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>
                {dateVal ? formatDate(dateVal) : 'Recent'}
                {tipsCount > 0 ? ` · ${tipsCount} sighting tip${tipsCount !== 1 ? 's' : ''}` : ''}
              </span>
            </div>
          )}

          {hasReward && item.rewardNote && (
            <div className="item-card__meta-line" style={{ color: '#b45309' }}>
              <span>{truncate(item.rewardNote, 42)}</span>
            </div>
          )}
        </div>

        {/* Single-line Custody Strip for authority-held found items */}
        {custodyAuth && (
          <div className="item-card__custody-strip">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flexShrink: 0, color: 'var(--clr-success)' }}>
              <path d="M3 21h18" />
              <path d="M5 21V7l7-4 7 4v14" />
            </svg>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              Held at <strong style={{ color: 'var(--clr-text-primary)' }}>{custodyAuth.label}</strong>
              {item.custodyRoom ? ` · ${item.custodyRoom}` : ''}
            </span>
          </div>
        )}

        <div className="item-card__footer">
          <span className={`badge badge--${isResolved ? 'resolved' : 'pending'}`}>
            {isResolved ? 'Resolved' : 'Open'}
          </span>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={(e) => {
              e.stopPropagation();
              onClick(item);
            }}
          >
            {isResolved
              ? 'View'
              : claim?.blocked
                ? 'Blocked'
                : claim?.locked
                  ? `${lockMM}:${lockSS}`
                  : isLost
                    ? 'View Details'
                    : 'Verify & Claim'}
          </button>
        </div>
      </div>
    </article>
  );
}
