/**
 * TraceIt — 1-Bit Monochrome Pixel Character Avatar Component
 * PixelAvatar.jsx
 */

import React from 'react';
import { PIXEL_AVATARS, getAvatarIdForSeed } from '../services/pixelAvatars.js';
import '../css/pixel-avatar.css';

export default function PixelAvatar({
  id,
  seed = '',
  size = 36,
  round = false,
  className = '',
  title,
}) {
  const resolvedId =
    typeof id === 'number' && id >= 0 && id < PIXEL_AVATARS.length
      ? id
      : getAvatarIdForSeed(seed);
  const avatar = PIXEL_AVATARS[resolvedId];

  return (
    <span
      className={`pixel-avatar ${round ? 'pixel-avatar--round' : ''} ${className}`.trim()}
      style={{ width: `${size}px`, height: `${size}px` }}
      title={title || avatar.label}
    >
      <svg
        viewBox="0 0 20 20"
        fill="currentColor"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {avatar.rects.map((r, i) => (
          <rect key={i} x={r.x} y={r.y} width={r.w} height={1} />
        ))}
      </svg>
    </span>
  );
}
