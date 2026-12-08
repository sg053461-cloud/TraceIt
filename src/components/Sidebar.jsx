/**
 * TraceIt — Slim Left Navigation Rail & Mobile Drawer
 * Sidebar.jsx
 *
 * Desktop (>= 1024px): Elevated slim 84px rounded-2xl rail with TraceIt's
 * brand mark above Dashboard, iOS-smooth squircle pills framing icon + label,
 * selectable 1-bit pixel avatar with online dot, and theme toggle.
 * Mobile (< 1024px): Slide-over accessible navigation drawer.
 */

import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import PixelAvatar from './PixelAvatar.jsx';
import '../css/bento-workspace.css';

export default function Sidebar({
  activePage,
  onNavigate,
  isOpen,
  onClose,
  totalItemsCount = 0,
  matchesCount = 0,
  theme = 'light',
  onToggleTheme,
}) {
  const { user, logout, openAvatarPicker } = useAuth();

  const handleLinkClick = (page) => {
    onNavigate(page);
    onClose();
  };

  return (
    <>
      <aside
        id="sidebar"
        className={`sidebar sidebar--rail ${isOpen ? 'mobile-open' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Top TraceIt Logo Above Dashboard */}
        <button
          type="button"
          className="sidebar__rail-logo"
          onClick={() => handleLinkClick('dashboard')}
          aria-label="TraceIt Dashboard"
          title="TraceIt"
        >
          <img
            src="/images/logo-icon.png"
            alt="TraceIt"
            width="36"
            height="36"
            className="sidebar__rail-logo-img"
          />
          <span className="sidebar__rail-brand">TraceIt</span>
        </button>

        <div className="sidebar__divider" aria-hidden="true" />

        <nav className="sidebar__nav">
          <a
            href="#/dashboard"
            className={`sidebar__item ${activePage === 'dashboard' ? 'active' : ''}`}
            aria-current={activePage === 'dashboard' ? 'page' : 'false'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('dashboard');
            }}
            title="Dashboard"
          >
            <span className="sidebar__item-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
              </svg>
            </span>
            <span className="sidebar__item-label">Dashboard</span>
          </a>

          <a
            href="#/browse"
            className={`sidebar__item ${activePage === 'browse' ? 'active' : ''}`}
            aria-current={activePage === 'browse' ? 'page' : 'false'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('browse');
            }}
            title={`Browse Items (${totalItemsCount})`}
            aria-label={`Browse Items (${totalItemsCount})`}
          >
            <span className="sidebar__item-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
            <span className="sidebar__item-label">Browse</span>
            <span className="sidebar__badge sidebar__drawer-only" aria-hidden="true">
              {totalItemsCount}
            </span>
          </a>

          <a
            href="#/matches"
            className={`sidebar__item ${activePage === 'matches' ? 'active' : ''}`}
            aria-current={activePage === 'matches' ? 'page' : 'false'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('matches');
            }}
            title={`Smart Matches (${matchesCount})`}
            aria-label={`Smart Matches (${matchesCount})`}
          >
            <span className="sidebar__item-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12l2 2 4-4" />
                <path d="M21 12c0 4.97-4.03 9-9 9S3 16.97 3 12 7.03 3 12 3s9 4.03 9 9z" />
              </svg>
            </span>
            <span className="sidebar__item-label">Matches</span>
            {matchesCount > 0 && (
              <span className="sidebar__badge" aria-label={`${matchesCount} matches`}>
                {matchesCount}
              </span>
            )}
          </a>

          <div className="sidebar__section-label">Report</div>

          <a
            href="#/report-lost"
            className={`sidebar__item ${activePage === 'report-lost' || activePage === 'report-found' ? 'active' : ''}`}
            aria-current={activePage === 'report-lost' ? 'page' : 'false'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('report-lost');
            }}
            title="Report Item"
            aria-label="Report Item"
          >
            <span className="sidebar__item-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
            </span>
            <span className="sidebar__item-label">Report</span>
          </a>

          <a
            href="#/report-found"
            className={`sidebar__item sidebar__drawer-only ${activePage === 'report-found' ? 'active' : ''}`}
            aria-current={activePage === 'report-found' ? 'page' : 'false'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('report-found');
            }}
          >
            <span className="sidebar__item-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <span className="sidebar__item-label">Report Found</span>
          </a>

          <div className="sidebar__divider" aria-hidden="true" />
          <div className="sidebar__section-label">Insights</div>

          <a
            href="#/analytics"
            className={`sidebar__item ${activePage === 'analytics' ? 'active' : ''}`}
            aria-current={activePage === 'analytics' ? 'page' : 'false'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('analytics');
            }}
            title="Analytics"
          >
            <span className="sidebar__item-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
            </span>
            <span className="sidebar__item-label">Analytics</span>
          </a>

          <div className="sidebar__section-label">Account</div>

          <a
            href="#/settings"
            className={`sidebar__item ${activePage === 'settings' ? 'active' : ''}`}
            aria-current={activePage === 'settings' ? 'page' : 'false'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('settings');
            }}
            title="Settings"
          >
            <span className="sidebar__item-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </span>
            <span className="sidebar__item-label">Settings</span>
          </a>
        </nav>

        {/* Bottom Utility Stack on Desktop Rail */}
        <div className="sidebar__rail-bottom">
          {user && (
            <button
              type="button"
              className="pixel-avatar-trigger"
              onClick={openAvatarPicker}
              aria-label={`Change character avatar (${user.name})`}
              title={`${user.name} — Choose pixel character`}
            >
              <span className="rail-avatar-wrap">
                <PixelAvatar
                  id={user.avatarId}
                  seed={user.email || user.name}
                  size={36}
                />
                <span className="rail-online-dot" aria-hidden="true" />
              </span>
            </button>
          )}

          {onToggleTheme && (
            <button
              type="button"
              className="rail-theme-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            >
              {theme === 'dark' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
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
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          )}
        </div>

        {/* Mobile Drawer User Section */}
        {user && (
          <div className="sidebar__user">
            <div className="sidebar__user-inner">
              <button
                type="button"
                className="pixel-avatar-trigger"
                onClick={openAvatarPicker}
                aria-label="Choose pixel character"
                title="Choose pixel character"
              >
                <PixelAvatar
                  id={user.avatarId}
                  seed={user.email || user.name}
                  size={38}
                />
              </button>
              <div className="sidebar__user-details">
                <div className="sidebar__user-name" title={user.name}>
                  {user.name}
                </div>
                <div className="sidebar__user-role">
                  <span>{user.role}</span>
                  {user.studentId ? ` · ${user.studentId}` : ''}
                </div>
              </div>
              <button
                type="button"
                className="sidebar__logout-btn"
                id="sidebar-logout-btn"
                onClick={logout}
                aria-label="Sign out"
                title="Sign out"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        <div className="sidebar__footer">
          <button
            type="button"
            className="btn btn--primary btn--full btn--sm"
            onClick={() => handleLinkClick('report-lost')}
          >
            + Report Lost Item
          </button>
        </div>
      </aside>

      <div
        id="sidebar-overlay"
        className={`sidebar-overlay ${isOpen ? 'visible' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
    </>
  );
}
