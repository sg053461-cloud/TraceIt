/**
 * TraceIt — Browse Page Component
 * BrowsePage.jsx
 *
 * Accessible, deduplicated catalog view with unified filter panel,
 * segmented type filters, category chips, sorting, ItemCard grid,
 * and pagination.
 */

import React, { useState, useMemo, useEffect } from 'react';
import ItemCard from '../components/ItemCard.jsx';
import { CATEGORIES } from '../services/utils.js';

const ITEMS_PER_PAGE = 9;

export default function BrowsePage({
  items,
  searchQuery,
  onSearchChange,
  onViewDetail,
  onNavigate,
}) {
  const [selectedType, setSelectedType] = useState(''); // '' | 'lost' | 'found' | 'urgent' | 'reward'
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSort, setSelectedSort] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);

  // Reset pagination whenever external searchQuery or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedType, selectedCategory, selectedSort]);

  const handleSearchInput = (val) => {
    onSearchChange(val);
    setCurrentPage(1);
  };

  const handleTypeSelect = (nextType) => {
    setSelectedType((prev) => (prev === nextType ? '' : nextType));
    setCurrentPage(1);
  };

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSortSelect = (sortVal) => {
    setSelectedSort(sortVal);
    setCurrentPage(1);
  };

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
    } else if (selectedType === 'reward') {
      result = result.filter((item) => item.type === 'lost' && item.rewardAmount > 0 && item.status !== 'resolved');
    } else if (selectedType) {
      result = result.filter((item) => item.type === selectedType);
    }

    if (selectedCategory) {
      result = result.filter((item) => item.category === selectedCategory);
    }

    // Pin active urgent items at top, then apply chosen sort
    result.sort((a, b) => {
      const aUrgent = a.isUrgent && a.status !== 'resolved' ? 1 : 0;
      const bUrgent = b.isUrgent && b.status !== 'resolved' ? 1 : 0;
      if (bUrgent !== aUrgent) {
        return bUrgent - aUrgent;
      }

      if (selectedSort === 'newest') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      if (selectedSort === 'oldest') {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }
      if (selectedSort === 'name-az') {
        return (a.name || '').localeCompare(b.name || '');
      }
      if (selectedSort === 'name-za') {
        return (b.name || '').localeCompare(a.name || '');
      }
      return 0;
    });

    return result;
  }, [items, searchQuery, selectedType, selectedCategory, selectedSort]);

  const activeUrgentCount = useMemo(
    () => items.filter((i) => i.isUrgent && i.status !== 'resolved').length,
    [items]
  );

  const activeRewardCount = useMemo(
    () => items.filter((i) => i.type === 'lost' && i.rewardAmount > 0 && i.status !== 'resolved').length,
    [items]
  );

  const totalItems = filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const hasActiveFilters = Boolean(
    (searchQuery && searchQuery.trim()) ||
    selectedType !== '' ||
    selectedCategory !== '' ||
    selectedSort !== 'newest'
  );

  const handleResetFilters = () => {
    onSearchChange('');
    setSelectedType('');
    setSelectedCategory('');
    setSelectedSort('newest');
    setCurrentPage(1);
  };

  const typeTabs = [
    { value: '', label: 'All', count: items.length },
    { value: 'lost', label: 'Lost' },
    { value: 'found', label: 'Found' },
    { value: 'urgent', label: 'Urgent', count: activeUrgentCount },
    { value: 'reward', label: 'Rewards', count: activeRewardCount },
  ];

  return (
    <div className="page-container">
      {/* Page Header */}
      <header className="page-header flex-between flex-wrap gap-4">
        <div>
          <h1>Browse Items</h1>
          <p>Search lost and found reports across campus with privacy-protected verification.</p>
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

      {/* Unified Filter Panel */}
      <div className="browse-panel" role="search" aria-label="Filter and search items">
        <div className="browse-panel__top">
          <div className="search-bar flex-1" style={{ minWidth: '220px' }}>
            <span className="search-bar__icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </span>
            <input
              type="search"
              id="browse-search"
              placeholder="Search by item, brand, color, or campus location…"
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

          <div className="seg-tabs" role="group" aria-label="Filter by report type">
            {typeTabs.map((tab) => {
              const isActive = selectedType === tab.value;
              return (
                <button
                  key={tab.value || 'all'}
                  type="button"
                  aria-pressed={isActive}
                  className={`seg-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => {
                    if (tab.value === '') {
                      setSelectedType('');
                      setCurrentPage(1);
                    } else {
                      handleTypeSelect(tab.value);
                    }
                  }}
                >
                  <span>{tab.label}</span>
                  {typeof tab.count === 'number' && (
                    <span className="seg-tab__count">{tab.count}</span>
                  )}
                </button>
              );
            })}
          </div>

          <select
            id="filter-sort"
            className="form-control"
            style={{ width: 'auto', minWidth: '138px' }}
            aria-label="Sort items"
            value={selectedSort}
            onChange={(e) => handleSortSelect(e.target.value)}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name-az">Name A–Z</option>
            <option value="name-za">Name Z–A</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              id="filter-reset"
              className="btn btn--ghost btn--sm"
              aria-label="Clear all filters"
              onClick={handleResetFilters}
            >
              Reset
            </button>
          )}
        </div>

        <div className="browse-panel__bottom">
          <div
            id="category-chips"
            className="chip-group"
            role="group"
            aria-label="Filter by category"
          >
            <button
              type="button"
              className={`chip ${selectedCategory === '' ? 'active' : ''}`}
              aria-pressed={selectedCategory === ''}
              onClick={() => handleCategorySelect('')}
            >
              All Categories
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.value}
                type="button"
                className={`chip ${selectedCategory === c.value ? 'active' : ''}`}
                aria-pressed={selectedCategory === c.value}
                onClick={() => handleCategorySelect(c.value)}
              >
                {c.emoji} {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Summary Bar */}
      <div className="browse-results-bar">
        <div className="flex items-center gap-3 flex-wrap">
          <p
            id="browse-info"
            style={{ fontSize: 'var(--text-sm)', color: 'var(--clr-text-secondary)', margin: 0 }}
            aria-live="polite"
          >
            Showing <strong style={{ color: 'var(--clr-text-primary)' }}>{paginatedItems.length}</strong> of{' '}
            <strong style={{ color: 'var(--clr-text-primary)' }}>{totalItems}</strong> reports
          </p>
          {activeUrgentCount > 0 && selectedType !== 'urgent' && (
            <button
              type="button"
              className="badge badge--lost"
              style={{ border: 'none', cursor: 'pointer' }}
              onClick={() => {
                setSelectedType('urgent');
                setCurrentPage(1);
              }}
              title="Filter to urgent items only"
            >
              {activeUrgentCount} urgent pinned first
            </button>
          )}
        </div>
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={() => onNavigate('matches')}
        >
          View Smart Matches
        </button>
      </div>

      {/* Items Grid */}
      <section aria-label="Items listing">
        {paginatedItems.length === 0 ? (
          <div className="pro-card" style={{ padding: '48px 24px', textAlign: 'center' }}>
            <div aria-hidden="true" style={{ marginBottom: '12px', color: 'var(--clr-text-tertiary)' }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" style={{ margin: '0 auto' }}>
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <h3 className="empty-state__title">No matching reports</h3>
            <p className="empty-state__message" style={{ color: 'var(--clr-text-secondary)', marginBottom: '16px' }}>
              Try clearing your search terms or switching back to all categories.
            </p>
            <button type="button" className="btn btn--secondary btn--sm" onClick={handleResetFilters}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div id="browse-grid" className="grid grid-auto" aria-live="polite">
            {paginatedItems.map((item) => (
              <ItemCard key={item.id} item={item} onClick={onViewDetail} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div id="pagination" className="pagination" role="navigation" aria-label="Pagination" style={{ marginTop: '32px' }}>
            <button
              type="button"
              className="pagination__btn"
              disabled={safePage === 1}
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Previous page"
            >
              ‹
            </button>

            {Array.from({ length: totalPages }, (_, i) => {
              const p = i + 1;
              const isCurrent = p === safePage;
              const show = p === 1 || p === totalPages || Math.abs(p - safePage) <= 1;
              if (!show) return null;
              return (
                <button
                  key={p}
                  type="button"
                  className={`pagination__btn ${isCurrent ? 'active' : ''}`}
                  onClick={() => {
                    setCurrentPage(p);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  aria-label={`Page ${p}`}
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  {p}
                </button>
              );
            })}

            <button
              type="button"
              className="pagination__btn"
              disabled={safePage === totalPages}
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Next page"
            >
              ›
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
