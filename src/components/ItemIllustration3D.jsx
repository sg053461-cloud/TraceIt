/**
 * TraceIt — Playful 3D Cartoonized Item Illustration Component
 * ItemIllustration3D.jsx
 *
 * Renders Figma-style chunky 3D illustrated item thumbnails on soft
 * pastel/neutral studio pads for Browse Items cards and Quick Preview.
 */

import React from 'react';

function resolveArchetype(item) {
  const name = (item?.name || '').toLowerCase();
  const cat = (item?.category || '').toLowerCase();

  if (cat === 'id-card' || /\bid\b|card|lanyard|ticket|badge/.test(name)) return 'id-card';
  if (/bottle|flask|tumbler|thermos|mug/.test(name)) return 'bottle';
  if (/calc|casio|scientific|fx-/.test(name)) return 'calculator';
  if (/airpod|earbud|headphone|buds|pod/.test(name)) return 'earbuds';
  if (/phone|iphone|samsung|pixel|mobile/.test(name)) return 'phone';
  if (cat === 'electronics' || /laptop|macbook|ipad|tablet|charger/.test(name)) return 'laptop';
  if (cat === 'keys' || /key/.test(name)) return 'keys';
  if (cat === 'wallet' || /wallet|purse|pouch/.test(name)) return 'wallet';
  if (cat === 'bag' || /bag|backpack|sleeve|sack/.test(name)) return 'bag';
  if (cat === 'jewelry' || /watch|ring|chain|bracelet/.test(name)) return 'watch';
  if (cat === 'books' || cat === 'documents' || /book|note|file|binder/.test(name)) return 'books';
  if (cat === 'accessories' || /glass|spectacle|umbrella|cap/.test(name)) return 'glasses';
  if (cat === 'sports' || /ball|racket|bat|gym/.test(name)) return 'sports';
  if (cat === 'clothing' || /hoodie|jacket|shirt|coat/.test(name)) return 'clothing';
  return 'box';
}

const PAD_BACKGROUNDS = {
  'id-card':    'linear-gradient(145deg, rgba(99, 102, 241, 0.14), rgba(168, 85, 247, 0.08))',
  bottle:       'linear-gradient(145deg, rgba(14, 165, 233, 0.14), rgba(34, 211, 238, 0.08))',
  calculator:   'linear-gradient(145deg, rgba(16, 185, 129, 0.14), rgba(59, 130, 246, 0.08))',
  laptop:       'linear-gradient(145deg, rgba(99, 102, 241, 0.14), rgba(59, 130, 246, 0.08))',
  earbuds:      'linear-gradient(145deg, rgba(244, 63, 94, 0.12), rgba(251, 146, 60, 0.08))',
  phone:        'linear-gradient(145deg, rgba(59, 130, 246, 0.14), rgba(99, 102, 241, 0.08))',
  keys:         'linear-gradient(145deg, rgba(245, 158, 11, 0.15), rgba(239, 68, 68, 0.08))',
  wallet:       'linear-gradient(145deg, rgba(234, 88, 12, 0.14), rgba(244, 63, 94, 0.08))',
  bag:          'linear-gradient(145deg, rgba(16, 185, 129, 0.14), rgba(20, 184, 166, 0.08))',
  watch:        'linear-gradient(145deg, rgba(168, 85, 247, 0.14), rgba(236, 72, 153, 0.08))',
  books:        'linear-gradient(145deg, rgba(245, 158, 11, 0.14), rgba(16, 185, 129, 0.08))',
  glasses:      'linear-gradient(145deg, rgba(236, 72, 153, 0.12), rgba(99, 102, 241, 0.08))',
  sports:       'linear-gradient(145deg, rgba(249, 115, 22, 0.14), rgba(234, 179, 8, 0.08))',
  clothing:     'linear-gradient(145deg, rgba(99, 102, 241, 0.12), rgba(14, 165, 233, 0.08))',
  box:          'linear-gradient(145deg, rgba(100, 116, 139, 0.14), rgba(148, 163, 184, 0.08))',
};

function renderArt(kind) {
  switch (kind) {
    case 'id-card':
      return (
        <g transform="translate(8, 2)">
          {/* Soft floor shadow */}
          <ellipse cx="44" cy="84" rx="28" ry="5" fill="rgba(15,23,42,0.16)" />
          {/* Lanyard Strap */}
          <path d="M35 8L44 26L53 8" stroke="#E11D48" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="39" y="22" width="10" height="8" rx="3" fill="#475569" />
          {/* 3D Extruded Edge */}
          <g transform="rotate(-6 44 54)">
            <rect x="17" y="31" width="56" height="46" rx="10" fill="#4F46E5" />
            {/* Main Card Body */}
            <rect x="14" y="28" width="56" height="44" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
            <rect x="14" y="28" width="56" height="12" rx="6" fill="#6366F1" />
            {/* Avatar Square */}
            <rect x="20" y="45" width="16" height="18" rx="4" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1" />
            <circle cx="28" cy="51" r="3.5" fill="#6366F1" />
            <path d="M23 61C23 58 33 58 33 61" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" />
            {/* Text Lines & Chip */}
            <rect x="41" y="47" width="22" height="4" rx="2" fill="#1E293B" />
            <rect x="41" y="54" width="16" height="3.5" rx="1.75" fill="#94A3B8" />
            <rect x="41" y="61" width="12" height="3" rx="1.5" fill="#E11D48" />
          </g>
        </g>
      );

    case 'bottle':
      return (
        <g transform="translate(8, 2)">
          <ellipse cx="44" cy="85" rx="22" ry="5" fill="rgba(15,23,42,0.16)" />
          {/* Carry Loop */}
          <circle cx="44" cy="14" r="6" stroke="#334155" strokeWidth="3.5" fill="none" />
          {/* Cap */}
          <rect x="34" y="18" width="20" height="9" rx="3" fill="#0F172A" />
          <rect x="37" y="25" width="14" height="5" rx="1.5" fill="#94A3B8" />
          {/* 3D Cylinder Body */}
          <rect x="28" y="29" width="32" height="54" rx="11" fill="#0284C7" />
          <rect x="28" y="29" width="24" height="54" rx="10" fill="#0EA5E9" />
          {/* Specular Gloss Band */}
          <rect x="33" y="34" width="6" height="42" rx="3" fill="rgba(255,255,255,0.42)" />
          {/* Matte Grip Band */}
          <rect x="28" y="52" width="32" height="12" fill="#0369A1" />
          <circle cx="44" cy="58" r="3" fill="#38BDF8" />
        </g>
      );

    case 'calculator':
      return (
        <g transform="translate(8, 2)">
          <ellipse cx="44" cy="85" rx="24" ry="5" fill="rgba(15,23,42,0.16)" />
          <g transform="rotate(4 44 48)">
            {/* 3D Side Shadow */}
            <rect x="24" y="17" width="44" height="66" rx="10" fill="#1E293B" />
            {/* Body */}
            <rect x="21" y="14" width="44" height="65" rx="10" fill="#334155" stroke="#475569" strokeWidth="1.5" />
            {/* Glossy Screen */}
            <rect x="27" y="20" width="32" height="15" rx="4" fill="#A7F3D0" />
            <rect x="35" y="26" width="20" height="4" rx="2" fill="#065F46" />
            {/* Tactile Buttons */}
            <rect x="27" y="40" width="7" height="6" rx="2" fill="#94A3B8" />
            <rect x="37" y="40" width="7" height="6" rx="2" fill="#94A3B8" />
            <rect x="47" y="40" width="12" height="6" rx="2" fill="#F43F5E" />
            <rect x="27" y="49" width="7" height="6" rx="2" fill="#E2E8F0" />
            <rect x="37" y="49" width="7" height="6" rx="2" fill="#E2E8F0" />
            <rect x="47" y="49" width="12" height="6" rx="2" fill="#6366F1" />
            <rect x="27" y="58" width="7" height="6" rx="2" fill="#E2E8F0" />
            <rect x="37" y="58" width="7" height="6" rx="2" fill="#E2E8F0" />
            <rect x="47" y="58" width="12" height="14" rx="2.5" fill="#10B981" />
            <rect x="27" y="67" width="17" height="5" rx="2" fill="#E2E8F0" />
          </g>
        </g>
      );

    case 'laptop':
      return (
        <g transform="translate(6, 4)">
          <ellipse cx="46" cy="80" rx="34" ry="5" fill="rgba(15,23,42,0.16)" />
          {/* Screen Lid */}
          <rect x="18" y="16" width="56" height="39" rx="7" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
          <rect x="22" y="20" width="48" height="31" rx="4" fill="#6366F1" />
          <rect x="27" y="25" width="22" height="10" rx="3" fill="rgba(255,255,255,0.88)" />
          <rect x="27" y="38" width="38" height="7" rx="2.5" fill="rgba(255,255,255,0.35)" />
          {/* Keyboard Deck */}
          <path d="M12 56H80L86 73C86.6 75 85 77 83 77H9C7 77 5.4 75 6 73L12 56Z" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.2" />
          <path d="M17 60H75L78 67H14L17 60Z" fill="#475569" />
          <rect x="37" y="70" width="18" height="4" rx="2" fill="#94A3B8" />
        </g>
      );

    case 'earbuds':
      return (
        <g transform="translate(8, 4)">
          <ellipse cx="44" cy="80" rx="26" ry="5" fill="rgba(15,23,42,0.16)" />
          <rect x="22" y="24" width="44" height="50" rx="16" fill="#E2E8F0" />
          <rect x="20" y="22" width="44" height="49" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M20 40H64" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="35" y="38" width="14" height="4" rx="2" fill="#94A3B8" />
          <circle cx="42" cy="51" r="2.5" fill="#10B981" />
          {/* Gloss shine */}
          <rect x="26" y="27" width="8" height="8" rx="4" fill="#F1F5F9" />
        </g>
      );

    case 'phone':
      return (
        <g transform="translate(8, 2)">
          <ellipse cx="44" cy="84" rx="22" ry="5" fill="rgba(15,23,42,0.16)" />
          <g transform="rotate(-6 44 48)">
            <rect x="27" y="15" width="38" height="66" rx="10" fill="#1E293B" />
            <rect x="25" y="13" width="38" height="65" rx="10" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
            <rect x="29" y="18" width="30" height="55" rx="6" fill="#3B82F6" />
            <rect x="38" y="21" width="12" height="3.5" rx="1.75" fill="#0F172A" />
            <circle cx="44" cy="44" r="9" fill="rgba(255,255,255,0.28)" />
            <rect x="34" y="58" width="20" height="5" rx="2.5" fill="#FFFFFF" />
          </g>
        </g>
      );

    case 'keys':
      return (
        <g transform="translate(8, 4)">
          <ellipse cx="44" cy="80" rx="26" ry="5" fill="rgba(15,23,42,0.15)" />
          {/* Keyring */}
          <circle cx="30" cy="34" r="14" stroke="#94A3B8" strokeWidth="4.5" fill="none" />
          {/* Crimson Campus Tag */}
          <g transform="rotate(-18 28 52)">
            <rect x="16" y="42" width="22" height="32" rx="7" fill="#E11D48" />
            <circle cx="27" cy="49" r="3" fill="#FFFFFF" />
            <rect x="22" y="58" width="10" height="4" rx="2" fill="rgba(255,255,255,0.65)" />
          </g>
          {/* Brass 3D Key */}
          <g transform="rotate(24 48 44)">
            <circle cx="42" cy="36" r="11" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />
            <circle cx="42" cy="36" r="3.5" fill="#FEF3C7" />
            <rect x="51" y="32" width="24" height="8" rx="3" fill="#FBBF24" />
            <rect x="61" y="40" width="5" height="6" rx="1" fill="#D97706" />
            <rect x="68" y="40" width="5" height="8" rx="1" fill="#D97706" />
          </g>
        </g>
      );

    case 'wallet':
      return (
        <g transform="translate(8, 4)">
          <ellipse cx="44" cy="80" rx="30" ry="5" fill="rgba(15,23,42,0.16)" />
          {/* Card Peeking Out */}
          <rect x="24" y="20" width="38" height="22" rx="5" fill="#6366F1" transform="rotate(-6 24 20)" />
          {/* Back Fold */}
          <rect x="18" y="30" width="54" height="42" rx="10" fill="#7C2D12" />
          {/* Front Wallet Body */}
          <rect x="16" y="28" width="54" height="40" rx="10" fill="#C2410C" stroke="#9A3412" strokeWidth="1.5" />
          {/* Strap Flap */}
          <rect x="50" y="40" width="23" height="15" rx="6" fill="#EA580C" stroke="#7C2D12" strokeWidth="1.5" />
          <circle cx="58" cy="47.5" r="3" fill="#FDE68A" />
        </g>
      );

    case 'bag':
      return (
        <g transform="translate(8, 2)">
          <ellipse cx="44" cy="84" rx="28" ry="5" fill="rgba(15,23,42,0.16)" />
          {/* Top Handle */}
          <path d="M36 20C36 12 52 12 52 20" stroke="#065F46" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          {/* Back Shadow */}
          <rect x="21" y="22" width="48" height="58" rx="14" fill="#047857" />
          {/* Main Pack */}
          <rect x="19" y="20" width="48" height="57" rx="14" fill="#10B981" />
          {/* Zip Hood */}
          <path d="M23 35C23 26 63 26 63 35" stroke="#065F46" strokeWidth="2.5" fill="none" />
          {/* Front Pocket */}
          <rect x="25" y="44" width="36" height="24" rx="8" fill="#059669" />
          <rect x="33" y="49" width="20" height="3.5" rx="1.75" fill="#A7F3D0" />
        </g>
      );

    case 'watch':
      return (
        <g transform="translate(8, 2)">
          <ellipse cx="44" cy="84" rx="18" ry="5" fill="rgba(15,23,42,0.16)" />
          {/* Straps */}
          <rect x="33" y="10" width="22" height="68" rx="8" fill="#334155" />
          {/* Case */}
          <rect x="26" y="24" width="36" height="40" rx="11" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
          <rect x="59" y="38" width="5" height="10" rx="2" fill="#94A3B8" />
          {/* Dial */}
          <rect x="31" y="29" width="26" height="30" rx="7" fill="#0F172A" />
          <circle cx="44" cy="44" r="8" stroke="#A855F7" strokeWidth="3" fill="none" />
          <path d="M44 40V44L47 46" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'books':
      return (
        <g transform="translate(8, 4)">
          <ellipse cx="44" cy="80" rx="30" ry="5" fill="rgba(15,23,42,0.16)" />
          {/* Bottom Book */}
          <rect x="16" y="48" width="56" height="26" rx="5" fill="#0F766E" />
          <rect x="20" y="52" width="48" height="18" rx="3" fill="#FFFFFF" />
          {/* Top Book */}
          <g transform="rotate(-5 44 36)">
            <rect x="18" y="22" width="52" height="28" rx="5" fill="#F59E0B" />
            <rect x="22" y="26" width="44" height="20" rx="3" fill="#FEF3C7" />
            <rect x="52" y="22" width="7" height="34" rx="2" fill="#E11D48" />
          </g>
        </g>
      );

    case 'glasses':
      return (
        <g transform="translate(6, 6)">
          <ellipse cx="46" cy="74" rx="30" ry="5" fill="rgba(15,23,42,0.15)" />
          <path d="M20 34L28 24M72 34L64 24" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          <rect x="14" y="34" width="27" height="22" rx="9" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <rect x="51" y="34" width="27" height="22" rx="9" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <rect x="19" y="38" width="17" height="14" rx="5" fill="#EC4899" fillOpacity="0.35" />
          <rect x="56" y="38" width="17" height="14" rx="5" fill="#6366F1" fillOpacity="0.35" />
          <path d="M41 42C44 39 48 39 51 42" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      );

    case 'sports':
      return (
        <g transform="translate(8, 2)">
          <ellipse cx="44" cy="84" rx="24" ry="5" fill="rgba(15,23,42,0.16)" />
          <circle cx="44" cy="46" r="28" fill="#F97316" />
          <circle cx="41" cy="43" r="24" fill="#FB923C" />
          <path d="M20 46H68M44 18V74" stroke="#7C2D12" strokeWidth="2.4" />
          <path d="M26 26C36 38 36 54 26 66M62 26C52 38 52 54 62 66" stroke="#7C2D12" strokeWidth="2.4" fill="none" />
          <ellipse cx="34" cy="32" rx="7" ry="4" transform="rotate(-25 34 32)" fill="rgba(255,255,255,0.45)" />
        </g>
      );

    case 'clothing':
      return (
        <g transform="translate(8, 2)">
          <ellipse cx="44" cy="84" rx="26" ry="5" fill="rgba(15,23,42,0.15)" />
          <path d="M28 24L14 36L22 46L28 40V76H60V40L66 46L74 36L60 24L52 20H36L28 24Z" fill="#6366F1" stroke="#4F46E5" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M36 20C36 27 52 27 52 20" stroke="#C7D2FE" strokeWidth="2.5" fill="none" />
          <rect x="34" y="48" width="20" height="14" rx="4" fill="#4F46E5" />
        </g>
      );

    default:
      return (
        <g transform="translate(8, 2)">
          <ellipse cx="44" cy="84" rx="28" ry="5" fill="rgba(15,23,42,0.15)" />
          <rect x="20" y="30" width="48" height="44" rx="10" fill="#94A3B8" />
          <rect x="18" y="28" width="48" height="42" rx="10" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
          <path d="M18 42H66" stroke="#64748B" strokeWidth="2" />
          <rect x="36" y="28" width="12" height="16" fill="#F59E0B" />
        </g>
      );
  }
}

export default function ItemIllustration3D({
  item,
  size = 86,
  className = '',
  withPad = false,
  height = 132,
  children = null,
}) {
  const kind = resolveArchetype(item);
  const bg = PAD_BACKGROUNDS[kind] || PAD_BACKGROUNDS.box;

  const svgNode = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 104 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {renderArt(kind)}
    </svg>
  );

  if (!withPad) return svgNode;

  return (
    <div
      className="browse-3d-pad"
      style={{ background: bg, height: `${height}px`, width: '100%' }}
    >
      {svgNode}
      {children}
    </div>
  );
}
