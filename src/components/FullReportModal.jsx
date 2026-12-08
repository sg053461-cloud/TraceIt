/**
 * TraceIt — Full Item Report Modal Component
 * FullReportModal.jsx
 *
 * Centered, studio-animated floating report modal triggered from Browse Items
 * Item Quick Preview. Displays 3D item showcase, location card, metadata grid,
 * Claim Shield verification checklist, 3-step horizontal timeline, and actions.
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import ItemIllustration3D from './ItemIllustration3D.jsx';
import {
  formatDate,
  getCategoryLabel,
  getCustodyAuthority,
} from '../services/utils.js';

function getReportTag(id = '') {
  let hash = 2049;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) % 9000 + 1000;
  }
  return `#TR-${hash}`;
}

function formatReportedStamp(item) {
  const raw = item?.createdAt || item?.dateFound || item?.dateLost;
  const d = raw ? new Date(raw) : null;
  if (!d || Number.isNaN(d.getTime())) return formatDate(raw);
  const datePart = d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const timePart = d.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  return `${datePart}, ${timePart.toUpperCase()}`;
}

export default function FullReportModal({
  item,
  matchPct = 0,
  onClose,
  onProceedToDetail,
}) {
  const [closing, setClosing] = useState(false);
  const timerRef = useRef(null);

  const requestClose = useCallback(() => {
    setClosing((prev) => {
      if (prev) return prev;
      timerRef.current = setTimeout(() => {
        onClose?.();
      }, 200);
      return true;
    });
  }, [onClose]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') requestClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [requestClose]);

  if (!item) return null;

  const isFound = item.type === 'found';
  const isResolved = item.status === 'resolved';
  const isUrgent = Boolean(item.isUrgent && !isResolved);
  const reportCode = getReportTag(item.id);
  const location = item.locationLost || item.locationFound || 'Central Campus';
  const custodyAuth =
    isFound && item.custodyMode === 'authority' && item.custodyAuthority
      ? getCustodyAuthority(item.custodyAuthority)
      : null;

  const heldAtLabel = custodyAuth
    ? `${custodyAuth.label}${item.custodyRoom ? ` · ${item.custodyRoom}` : ''}`
    : item.currentlyWith || (isFound ? 'Campus Security / Finder' : 'Reported by Owner');

  const isMatched = matchPct > 0 || isResolved;

  const handleActionClick = () => {
    if (closing) return;
    setClosing(true);
    timerRef.current = setTimeout(() => {
      onClose?.();
      onProceedToDetail?.(item);
    }, 180);
  };

  return (
    <div
      className={`full-report-backdrop${closing ? ' is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="full-report-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <div className="full-report-dialog">
        {/* ── Modal Header ──────────────────────────────── */}
        <div className="full-report-header">
          <h2 id="full-report-heading" className="full-report-title">
            <span>Full Item Report</span>
            <span style={{ opacity: 0.45 }}>•</span>
            <span className="bento-mono" style={{ color: '#5B5BF0', fontSize: '0.95rem' }}>
              {reportCode}
            </span>
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className={`analytics-delta-pill ${isFound ? 'is-emerald' : 'is-coral'}`}>
              {isFound ? 'Found' : 'Lost'}
            </span>
            {isUrgent && <span className="analytics-delta-pill is-coral">Urgent</span>}
            {matchPct > 0 && (
              <span
                className="analytics-delta-pill bento-mono"
                style={{
                  background: 'rgba(91, 91, 240, 0.11)',
                  color: '#5B5BF0',
                }}
              >
                {matchPct}% Smart Match
              </span>
            )}
            <button
              type="button"
              className="full-report-close"
              aria-label="Close full item report"
              onClick={requestClose}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── Modal Body ────────────────────────────────── */}
        <div className="full-report-body">
          {/* Left Column: 3D Showcase + Location Card */}
          <div className="full-report-left">
            <div className="full-report-showcase">
              <ItemIllustration3D item={item} size={174} height={210} />
            </div>

            <div className="full-report-location-card">
              <span
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '10px',
                  background: 'rgba(91, 91, 240, 0.10)',
                  color: '#5B5BF0',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
                aria-hidden="true"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div style={{ minWidth: 0 }}>
                <div className="bento-row__title">{location}</div>
                <div className="bento-row__meta">
                  Central Campus · {custodyAuth ? custodyAuth.label : 'Verified Incident Pin'}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Metadata + Claim Shield + Timeline + Actions */}
          <div className="full-report-right">
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  margin: '0 0 14px',
                }}
              >
                {item.name}
              </h3>

              <div className="full-report-meta-grid">
                <div>
                  <div className="full-report-meta-k">Reported</div>
                  <div className="full-report-meta-v bento-mono" style={{ fontSize: '12.5px' }}>
                    {formatReportedStamp(item)}
                  </div>
                </div>
                <div>
                  <div className="full-report-meta-k">Category</div>
                  <div className="full-report-meta-v">{getCategoryLabel(item.category)}</div>
                </div>
                <div>
                  <div className="full-report-meta-k">{isFound ? 'Held at' : 'Status'}</div>
                  <div className="full-report-meta-v">
                    {isResolved ? 'Returned & Closed' : heldAtLabel}
                  </div>
                </div>
                <div>
                  <div className="full-report-meta-k">Color / Brand</div>
                  <div className="full-report-meta-v">
                    {[item.color, item.brand].filter(Boolean).join(' · ') || 'Campus Standard'}
                  </div>
                </div>
              </div>
            </div>

            {/* Claim Shield Verification Box */}
            <div className="full-report-shield-box">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '13px' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B5BF0" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                  </svg>
                  <span>Claim Shield Verification</span>
                </div>
                <span style={{ fontSize: '11px', color: '#64646E', fontWeight: 600 }}>
                  Security verification checklist
                </span>
              </div>

              <div className="full-report-check-row">
                <CheckIcon color="#10B981" />
                <span>
                  {matchPct > 0
                    ? `Match probability: ${matchPct}% (Auto-paired)`
                    : 'Match probability: Continuous smart scanning active'}
                </span>
              </div>
              <div className="full-report-check-row">
                <CheckIcon color="#10B981" />
                <span>Physical item description verification required</span>
              </div>
              <div className="full-report-check-row">
                <CheckIcon color="#10B981" />
                <span>Ownership check via student roll number</span>
              </div>
            </div>

            {/* 3-Step Horizontal Status Timeline */}
            <div className="full-report-timeline" aria-label="Recovery verification progress">
              <div className="full-report-step">
                <span className="full-report-step-dot is-done">
                  <CheckIcon color="#059669" size={11} />
                </span>
                <span>Reported</span>
              </div>

              <span className="full-report-step-line" />

              <div className="full-report-step">
                <span className={`full-report-step-dot ${isMatched ? 'is-done' : 'is-idle'}`}>
                  {isMatched ? <CheckIcon color="#059669" size={11} /> : null}
                </span>
                <span>Auto-Matched</span>
              </div>

              <span className="full-report-step-line" />

              <div className="full-report-step">
                <span className={`full-report-step-dot ${isResolved ? 'is-done' : 'is-active'}`}>
                  {isResolved ? <CheckIcon color="#059669" size={11} /> : null}
                </span>
                <span>{isResolved ? 'Returned' : 'Ready for Claim'}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="full-report-actions">
              <button
                type="button"
                className="full-report-primary-btn"
                onClick={handleActionClick}
              >
                {isFound && !isResolved
                  ? 'Claim & Verify Ownership →'
                  : 'Open Full Ownership Flow →'}
              </button>
              <button
                type="button"
                className="full-report-secondary-btn"
                onClick={handleActionClick}
              >
                {isFound ? 'Message Finder' : 'Message Owner / Submit Tip'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckIcon({ color = '#10B981', size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0 }}
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
