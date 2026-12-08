/**
 * TraceIt — 2026 Bento-Grid Browse Items Page
 * BrowsePage.jsx
 *
 * Dual-pane Bento catalog:
 * - Left (8-col): Search bar, type/category pills, and 2-3 column grid of
 *   playful 3D cartoonized item cards (6 per page).
 * - Right (4-col): Sticky Item Quick Preview panel displaying large 3D art,
 *   best smart-match confidence badge, structured metadata, Claim Shield
 *   protection notice, and Verify Ownership / Contact Finder actions.
 * - Bottom (12-col): Filter by Campus Zone pills & tabular pagination.
 */

import React, { useState, useMemo } from 'react';
import ItemIllustration3D from '../components/ItemIllustration3D.jsx';
import FullReportModal from '../components/FullReportModal.jsx';
import { getAllMatches } from '../services/matching.js';
import {
  CATEGORIES,
  getCategoryLabel,
  formatDate,
  truncate,
  getCustodyAuthority,
} from '../services/utils.js';

const ITEMS_PER_PAGE = 6;

export default function BrowsePage({
  items,
  searchQuery,
  onSearchChange,
  onViewDetail,
  onNavigate,
}) {
  const [selectedType, setSelectedType] = useState(''); // '' | 'lost' | 'found' | 'urgent'
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedZone, setSelectedZone] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [fullReportOpen, setFullReportOpen] = useState(false);

  const handleSearchInput = (val) => {
    onSearchChange(val);
    setCurrentPage(1);
  };

  const handleTypeSelect = (next) => {
    setSelectedType((prev) => (prev === next ? '' : next));
    setCurrentPage(1);
  };

  const handleCategorySelect = (cat) => {
    setSelectedCategory((prev) => (prev === cat ? '' : cat));
    setCurrentPage(1);
  };

  const handleZoneSelect = (zone) => {
    setSelectedZone((prev) => (prev === zone ? '' : zone));
    setCurrentPage(1);
  };

  // Top campus zones derived from existing reports (keeps filters realistic & live)
  const campusZones = useMemo(() => {
    const counts = new Map();
    for (const item of items) {
      const loc = (item.locationLost || item.locationFound || '').trim();
      if (!loc) continue;
      const zone = loc.split(',')[0].trim();
      if (zone) counts.set(zone, (counts.get(zone) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([zone]) => zone);
  }, [items]);

  const filteredItems = useMemo(() => {
    let result = [...items];

    if (searchQuery && searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((item) =>
        [
          item.name,
          item.category,
          item.brand,
          item.description,
          item.color,
          item.locationLost,
          item.locationFound,
        ].some((val) => val && val.toLowerCase().includes(q))
      );
    }

    if (selectedType === 'urgent') {
      result = result.filter((item) => item.isUrgent && item.status !== 'resolved');
    } else if (selectedType) {
      result = result.filter((item) => item.type === selectedType);
    }

    if (selectedCategory) {
      result = result.filter((item) => item.category === selectedCategory);
    }

    if (selectedZone) {
      const z = selectedZone.toLowerCase();
      result = result.filter((item) => {
        const loc = (item.locationLost || item.locationFound || '').toLowerCase();
        return loc.includes(z);
      });
    }

    // Pin active urgent reports first, then newest first
    result.sort((a, b) => {
      const aUrgent = a.isUrgent && a.status !== 'resolved' ? 1 : 0;
      const bUrgent = b.isUrgent && b.status !== 'resolved' ? 1 : 0;
      if (bUrgent !== aUrgent) return bUrgent - aUrgent;
      return new Date(b.createdAt || b.dateLost || b.dateFound) - new Date(a.createdAt || a.dateLost || a.dateFound);
    });

    return result;
  }, [items, searchQuery, selectedType, selectedCategory, selectedZone]);

  const totalItems = filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Resolve currently previewed item (stays valid across filters/pagination)
  const activePreview = useMemo(() => {
    if (selectedId) {
      const matchInPage = paginatedItems.find((i) => i.id === selectedId);
      if (matchInPage) return matchInPage;
      const matchInAll = filteredItems.find((i) => i.id === selectedId);
      if (matchInAll) return matchInAll;
    }
    return paginatedItems[0] || filteredItems[0] || null;
  }, [selectedId, paginatedItems, filteredItems]);

  // Precompute match pairs to display live confidence % on previewed item
  const allMatches = useMemo(() => {
    const lost = items.filter((i) => i.type === 'lost' && i.status !== 'resolved');
    const found = items.filter((i) => i.type === 'found' && i.status !== 'resolved');
    return getAllMatches(lost, found, 20);
  }, [items]);

  const previewBestMatchPct = useMemo(() => {
    if (!activePreview) return 0;
    let best = 0;
    for (const m of allMatches) {
      if (m.lostItem.id === activePreview.id || m.foundItem.id === activePreview.id) {
        if ((m.pct || 0) > best) best = Math.round(m.pct);
      }
    }
    return best;
  }, [activePreview, allMatches]);

  const hasFilters = Boolean(
    (searchQuery && searchQuery.trim()) || selectedType || selectedCategory || selectedZone
  );

  const resetAll = () => {
    onSearchChange('');
    setSelectedType('');
    setSelectedCategory('');
    setSelectedZone('');
    setCurrentPage(1);
  };

  const quickCategories = useMemo(() => {
    const present = new Set(items.map((i) => i.category).filter(Boolean));
    return CATEGORIES.filter((c) => present.has(c.value)).slice(0, 6);
  }, [items]);

  const startNum = totalItems === 0 ? 0 : startIndex + 1;
  const endNum = Math.min(startIndex + ITEMS_PER_PAGE, totalItems);

  const previewAuth =
    activePreview?.type === 'found' &&
    activePreview?.custodyMode === 'authority' &&
    activePreview?.custodyAuthority
      ? getCustodyAuthority(activePreview.custodyAuthority)
      : null;

  return (
    <div className="bento-shell">
      <div className="bento-grid">
        {/* ── Top-Left (8 cols): Browse Items Explorer ──────── */}
        <section className="bento-card bento-span-8" aria-labelledby="browse-title">
          <div className="bento-card__header" style={{ marginBottom: '12px' }}>
            <div>
              <h1 id="browse-title" className="bento-card__title">Browse Items</h1>
              <p className="bento-card__sub">
                Select any card to inspect details and smart-match signals on the right.
              </p>
            </div>
            <button
              type="button"
              className="bento-btn-violet"
              onClick={() => onNavigate('report-lost')}
            >
              + Report Item
            </button>
          </div>

          {/* Search + Filters */}
          <div className="browse-bento-toolbar" role="search" aria-label="Search and filter items">
            <div className="browse-bento-search-row">
              <div className="search-bar flex-1" style={{ minWidth: '210px' }}>
                <span className="search-bar__icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                </span>
                <input
                  type="search"
                  id="browse-search"
                  placeholder="Search items, locations, categories…"
                  aria-label="Search items"
                  value={searchQuery}
                  onChange={(e) => handleSearchInput(e.target.value)}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="browse-clear-btn"
                    aria-label="Clear search query"
                    onClick={() => handleSearchInput('')}
                  >
                    ×
                  </button>
                )}
              </div>

              <div className="bento-pills" role="group" aria-label="Filter by report type">
                {[
                  { id: '', label: 'All' },
                  { id: 'lost', label: 'Lost' },
                  { id: 'found', label: 'Found' },
                  { id: 'urgent', label: 'Urgent' },
                ].map((tab) => {
                  const active = selectedType === tab.id;
                  return (
                    <button
                      key={tab.id || 'all'}
                      type="button"
                      aria-pressed={active}
                      className={`bento-pill ${active ? 'is-active' : ''}`}
                      onClick={() => {
                        if (tab.id === '') {
                          setSelectedType('');
                          setCurrentPage(1);
                        } else {
                          handleTypeSelect(tab.id);
                        }
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {hasFilters && (
                <button type="button" className="bento-btn-outline" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={resetAll}>
                  Reset
                </button>
              )}
            </div>

            {/* Category Quick Chips */}
            <div className="chip-group" role="group" aria-label="Filter by category">
              <button
                type="button"
                className={`chip ${selectedCategory === '' ? 'active' : ''}`}
                aria-pressed={selectedCategory === ''}
                onClick={() => {
                  setSelectedCategory('');
                  setCurrentPage(1);
                }}
              >
                All Categories
              </button>
              {quickCategories.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  className={`chip ${selectedCategory === c.value ? 'active' : ''}`}
                  aria-pressed={selectedCategory === c.value}
                  onClick={() => handleCategorySelect(c.value)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3D Cartoonized Item Card Grid */}
          {paginatedItems.length === 0 ? (
            <div style={{ padding: '48px 16px', textAlign: 'center', margin: 'auto 0' }}>
              <h3 className="bento-card__title" style={{ marginBottom: '6px' }}>No matching items</h3>
              <p className="bento-card__sub" style={{ marginBottom: '16px' }}>
                Try clearing your filters or searching another campus landmark.
              </p>
              <button type="button" className="bento-btn-outline" onClick={resetAll}>
                Clear All Filters
              </button>
            </div>
          ) : (
            <div id="browse-grid" className="browse-3d-grid" aria-live="polite">
              {paginatedItems.map((item) => {
                const isSelected = activePreview?.id === item.id;
                const isResolved = item.status === 'resolved';
                const isUrgent = Boolean(item.isUrgent) && !isResolved;
                const loc = item.locationLost || item.locationFound || 'Campus';
                const dateLabel = formatDate(item.dateLost || item.dateFound || item.createdAt);

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`browse-3d-card ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setSelectedId(item.id)}
                    aria-pressed={isSelected}
                  >
                    <ItemIllustration3D item={item} withPad size={78} height={132}>
                      <div className="browse-3d-pad__badges">
                        <span className={`badge badge--${item.type}`}>
                          {item.type === 'lost' ? 'Lost' : 'Found'}
                        </span>
                        {isUrgent ? (
                          <span className="badge badge--lost">Urgent</span>
                        ) : isResolved ? (
                          <span className="badge badge--resolved">Resolved</span>
                        ) : null}
                      </div>
                    </ItemIllustration3D>

                    <h3 className="browse-3d-card__title" title={item.name}>
                      {item.name}
                    </h3>
                    <div className="browse-3d-card__meta">
                      {truncate(loc, 24)} · <span className="bento-mono">{dateLabel}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* ── Top-Right (4 cols): Sticky Quick Preview Panel ─── */}
        <aside className="bento-card bento-span-4 bento-preview-sticky" aria-label="Item Quick Preview">
          {!activePreview ? (
            <div style={{ padding: '48px 16px', textAlign: 'center', margin: 'auto 0' }}>
              <h2 className="bento-card__title">Item Quick Preview</h2>
              <p className="bento-card__sub" style={{ marginTop: '6px' }}>
                Select an item from the catalog to inspect details and start verification.
              </p>
            </div>
          ) : (
            <>
              <div className="bento-card__header" style={{ marginBottom: '12px' }}>
                <h2 className="bento-card__title">
                  {activePreview.type === 'lost' ? 'Lost Item Details' : 'Found Item Details'}
                </h2>
                {previewBestMatchPct > 0 ? (
                  <span
                    className="badge"
                    style={{
                      background: 'rgba(16, 185, 129, 0.14)',
                      color: '#10B981',
                      fontFamily: 'var(--font-mono)',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {previewBestMatchPct}% Smart Match
                  </span>
                ) : activePreview.isUrgent && activePreview.status !== 'resolved' ? (
                  <span className="badge badge--lost">Urgent</span>
                ) : (
                  <span className="badge badge--primary">Active</span>
                )}
              </div>

              {/* Large 3D Studio Preview + Zoom Button */}
              <div style={{ position: 'relative' }}>
                <ItemIllustration3D item={activePreview} withPad size={134} height={204} />
                <button
                  type="button"
                  className="browse-zoom-btn"
                  aria-label="Inspect full report details"
                  title="Open full report"
                  onClick={() => setFullReportOpen(true)}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 3 21 3 21 9" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="21" y1="3" x2="14" y2="10" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </svg>
                </button>
              </div>

              <div className="flex items-center gap-2 flex-wrap" style={{ marginBottom: '6px' }}>
                <span className={`badge badge--${activePreview.type}`}>
                  {activePreview.type === 'lost' ? 'Lost' : 'Found'}
                </span>
                {activePreview.isUrgent && activePreview.status !== 'resolved' && (
                  <span className="badge badge--lost">Urgent</span>
                )}
                {activePreview.type === 'lost' && activePreview.rewardAmount > 0 && activePreview.status !== 'resolved' && (
                  <span className="badge" style={{ background: 'var(--clr-warning-bg)', color: 'var(--clr-warning)' }}>
                    ₹{activePreview.rewardAmount} Reward
                  </span>
                )}
              </div>

              <h3 className="bento-card__title" style={{ fontSize: '1.125rem' }}>
                {activePreview.name}
              </h3>

              <div className="preview-spec-list">
                <div className="preview-spec-row">
                  <span className="preview-spec-row__k">Location</span>
                  <span className="preview-spec-row__v">
                    {activePreview.locationLost || activePreview.locationFound || 'Campus'}
                  </span>
                </div>
                <div className="preview-spec-row">
                  <span className="preview-spec-row__k">Reported</span>
                  <span className="preview-spec-row__v bento-mono">
                    {formatDate(activePreview.dateLost || activePreview.dateFound || activePreview.createdAt)}
                  </span>
                </div>
                <div className="preview-spec-row">
                  <span className="preview-spec-row__k">Category</span>
                  <span className="preview-spec-row__v">
                    {getCategoryLabel(activePreview.category)}
                  </span>
                </div>
                {activePreview.color && (
                  <div className="preview-spec-row">
                    <span className="preview-spec-row__k">Color</span>
                    <span className="preview-spec-row__v">{activePreview.color}</span>
                  </div>
                )}
                {previewAuth && (
                  <div className="preview-spec-row">
                    <span className="preview-spec-row__k">Custody</span>
                    <span className="preview-spec-row__v">
                      {previewAuth.label}{activePreview.custodyRoom ? ` · ${activePreview.custodyRoom}` : ''}
                    </span>
                  </div>
                )}
              </div>

              {activePreview.type === 'lost' && activePreview.description && (
                <p className="bento-card__sub" style={{ marginBottom: '16px', lineHeight: 1.55 }}>
                  {truncate(activePreview.description, 130)}
                </p>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: 'auto' }}>
                <button
                  type="button"
                  className="bento-btn-violet"
                  style={{ width: '100%', padding: '11px 16px' }}
                  onClick={() => onViewDetail(activePreview)}
                >
                  {activePreview.type === 'found' && activePreview.status !== 'resolved'
                    ? 'Verify Ownership →'
                    : 'Claim / Contact →'}
                </button>
                <button
                  type="button"
                  className="bento-btn-dark"
                  style={{ width: '100%' }}
                  onClick={() => setFullReportOpen(true)}
                >
                  View Full Report
                </button>
                <button
                  type="button"
                  className="bento-btn-outline"
                  style={{ width: '100%' }}
                  onClick={() => onViewDetail(activePreview)}
                >
                  {activePreview.type === 'found' ? 'Contact Finder' : 'Submit Sighting Tip'}
                </button>
              </div>

              <div
                style={{
                  marginTop: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  fontSize: '11.5px',
                  color: 'var(--clr-text-tertiary)',
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>Protected by Claim Shield</span>
              </div>
            </>
          )}
        </aside>

        {/* ── Bottom Bento Utility Strip (12 cols) ────────────── */}
        <div className="bento-card bento-span-12 bento-bottom-bar">
          <div className="flex items-center flex-wrap gap-2">
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--clr-text-secondary)', marginRight: '4px' }}>
              Filter by Campus Zone:
            </span>
            <div className="bento-pills" role="group" aria-label="Filter by campus zone">
              <button
                type="button"
                className={`bento-pill ${selectedZone === '' ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedZone('');
                  setCurrentPage(1);
                }}
              >
                All Zones
              </button>
              {campusZones.map((zone) => (
                <button
                  key={zone}
                  type="button"
                  className={`bento-pill ${selectedZone === zone ? 'is-active' : ''}`}
                  onClick={() => handleZoneSelect(zone)}
                >
                  {zone}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-3">
            <span className="bento-mono" style={{ fontSize: '12px', color: 'var(--clr-text-secondary)' }} aria-live="polite">
              Showing {startNum}–{endNum} of {totalItems} items
            </span>

            {totalPages > 1 && (
              <div className="pagination" role="navigation" aria-label="Pagination" style={{ margin: 0 }}>
                <button
                  type="button"
                  className="pagination__btn"
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                >
                  ‹
                </button>

                {Array.from({ length: totalPages }, (_, idx) => {
                  const pageNum = idx + 1;
                  const active = pageNum === safePage;
                  const show = pageNum === 1 || pageNum === totalPages || Math.abs(pageNum - safePage) <= 1;
                  if (!show) return null;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      className={`pagination__btn ${active ? 'active' : ''}`}
                      onClick={() => setCurrentPage(pageNum)}
                      aria-label={`Page ${pageNum}`}
                      aria-current={active ? 'page' : undefined}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  type="button"
                  className="pagination__btn"
                  disabled={safePage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  aria-label="Next page"
                >
                  ›
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {fullReportOpen && activePreview && (
        <FullReportModal
          item={activePreview}
          matchPct={previewBestMatchPct}
          onClose={() => setFullReportOpen(false)}
          onProceedToDetail={onViewDetail}
        />
      )}
    </div>
  );
}
