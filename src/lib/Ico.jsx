import React from 'react';
import { svgTone } from './theme.js';

// Stroke icon on a 24×24 grid, as used throughout the prototypes.
export default function Ico({ d, size = 20, sw = 1.8, stroke = 'currentColor', fill = 'none', style, children }) {
  const tone = svgTone(stroke);
  const st = tone ? { ...style, stroke: tone } : style;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={tone ? 'currentColor' : stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={st}>
      {children || <path d={d}></path>}
    </svg>
  );
}

export function Lock({ size = 15 }) {
  return (
    <Ico size={size} sw={2} style={{ flex: 'none' }}>
      <rect x="5" y="11" width="14" height="10" rx="2"></rect>
      <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
    </Ico>
  );
}

export function NavToggleIcon() {
  return (
    <Ico size={18} sw={2}>
      <rect x="3" y="4" width="18" height="16" rx="2"></rect>
      <path d="M9 4v16"></path>
    </Ico>
  );
}
