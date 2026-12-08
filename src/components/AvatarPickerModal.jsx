/**
 * TraceIt — Pixel Avatar Character Picker Modal
 * AvatarPickerModal.jsx
 *
 * Displays a 4x4 grid of all 16 1-bit pixel character portraits.
 * Selecting any portrait updates the user's avatar across navbar,
 * sidebar, landing bar, and claims with immediate persistence.
 */

import React, { useEffect } from 'react';
import PixelAvatar from './PixelAvatar.jsx';
import { PIXEL_AVATARS } from '../services/pixelAvatars.js';

export default function AvatarPickerModal({
  isOpen,
  selectedId,
  onSelect,
  onClose,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="avatar-picker-backdrop animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="avatar-picker-title"
      onClick={onClose}
    >
      <div
        className="avatar-picker-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="avatar-picker-header">
          <div>
            <h2 id="avatar-picker-title" className="avatar-picker-title">
              Choose Your Character
            </h2>
            <p className="avatar-picker-sub">
              Pick a 1-bit pixel portrait for your campus profile.
            </p>
          </div>
          <button
            type="button"
            className="avatar-picker-close"
            onClick={onClose}
            aria-label="Close character picker"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="avatar-picker-grid" role="listbox" aria-label="1-bit pixel characters">
          {PIXEL_AVATARS.map((av) => {
            const isSelected = av.id === selectedId;
            return (
              <button
                key={av.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`avatar-choice-card ${isSelected ? 'is-selected' : ''}`}
                onClick={() => {
                  onSelect(av.id);
                  onClose();
                }}
              >
                {isSelected && (
                  <span className="avatar-choice-card__check" aria-hidden="true">
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                )}
                <PixelAvatar id={av.id} size={46} />
                <span className="avatar-choice-card__label">{av.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
