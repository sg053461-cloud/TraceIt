/**
 * TraceIt — Aligned Workspace Header Navbar
 * Navbar.jsx
 *
 * Desktop (>= 1024px): Renders cleanly aligned with the 12-column Bento grid
 * beside the slim 76px navigation rail—displaying current page context, global
 * search bar (/ shortcut), active user chip, and Sign Out button without
 * duplicating the rail's logo, pixel avatar, or theme toggle.
 * Mobile (< 1024px): Displays mobile drawer button, brand, search, theme toggle,
 * pixel avatar, and Sign Out.
 */

import React, { useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import PixelAvatar from './PixelAvatar.jsx';

const PAGE_LABELS = {
  dashboard: 'Dashboard',
  browse: 'Browse Items',
  matches: 'Smart Matches',
  'report-lost': 'Report Lost Item',
  'report-found': 'Report Found Item',
  analytics: 'Analytics & Insights',
  settings: 'Settings',
};

export default function Navbar({
  activePage = 'dashboard',
  onToggleSidebar,
  onNavigate,
  theme,
  onToggleTheme,
  searchQuery,
  onSearchChange,
  isSidebarOpen,
}) {
  const { user, logout, openAvatarPicker } = useAuth();
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.key === '/' &&
        document.activeElement.tagName !== 'INPUT' &&
        document.activeElement.tagName !== 'TEXTAREA' &&
        document.activeElement.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      onNavigate('browse');
    }
  };

  const currentLabel = PAGE_LABELS[activePage] || 'TraceIt';

  return (
    <header className="navbar navbar--bento" role="banner">
      {/* Mobile Drawer Toggle */}
      <button
        type="button"
        className="navbar__toggle navbar__mobile-only"
        id="sidebar-toggle"
        onClick={onToggleSidebar}
        aria-label="Toggle navigation"
        aria-expanded={isSidebarOpen}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Mobile Brand (Hidden on Desktop since Rail Shows Logo) */}
      <a
        href="#/dashboard"
        className="navbar__brand navbar__mobile-only"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('dashboard');
        }}
        aria-label="TraceIt Home"
      >
        <div className="navbar__logo" aria-hidden="true">
          <img src="/images/logo-icon.png" alt="TraceIt" className="navbar__logo-img" width="32" height="32" />
        </div>
        <span>
          Trace<span className="gradient-text">It</span>
        </span>
      </a>

      {/* Desktop Breadcrumb Context Pill */}
      <div className="navbar-bento__crumb navbar__desktop-only">
        <span className="navbar-bento__dot" aria-hidden="true" />
        <span className="navbar-bento__page">{currentLabel}</span>
      </div>

      {/* Unified Search Input */}
      <div className="navbar__search" role="search">
        <span className="navbar__search-icon" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </span>
        <input
          ref={searchInputRef}
          type="search"
          id="global-search"
          placeholder="Search items… (press /)"
          aria-label="Search all items"
          value={searchQuery}
          onChange={(e) => {
            onSearchChange(e.target.value);
            onNavigate('browse');
          }}
          onKeyDown={handleSearchKeyDown}
        />
      </div>

      <nav className="navbar__actions" aria-label="Utility navigation">
        {/* Mobile Theme Switcher */}
        <button
          type="button"
          className="navbar__icon-btn navbar__mobile-only"
          id="theme-toggle"
          onClick={onToggleTheme}
          aria-label="Toggle dark mode"
          title="Toggle theme (Alt+T)"
        >
          {theme === 'dark' ? (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>

        {user ? (
          <div className="navbar__user" style={{ marginLeft: 0 }}>
            {/* Mobile Avatar Trigger */}
            <button
              type="button"
              className="pixel-avatar-trigger navbar__mobile-only"
              onClick={openAvatarPicker}
              aria-label={`Change character avatar (${user.name})`}
              title="Choose pixel character"
            >
              <PixelAvatar
                id={user.avatarId}
                seed={user.email || user.name}
                size={32}
              />
            </button>

            {/* Desktop Clean User Role Pill */}
            <button
              type="button"
              className="navbar-bento__user-chip navbar__desktop-only"
              onClick={openAvatarPicker}
              title="Switch pixel character"
            >
              <span className="navbar-bento__user-name">{user.name}</span>
              <span className="navbar-bento__user-role">{user.role}</span>
            </button>

            <button
              type="button"
              className="navbar__logout-btn"
              id="navbar-logout-btn"
              onClick={logout}
              aria-label="Sign out"
              title="Sign out"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => onNavigate('login')}
          >
            Sign In
          </button>
        )}
      </nav>
    </header>
  );
}
