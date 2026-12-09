import { theme } from './theme.js';

// The prototypes were authored with inline CSS strings. This turns such a string
// into a React style object, so the original style text can be kept as is.
// On the way, theme() swaps the wireframe greys for Crew Voice design tokens.
const cache = new Map();

export function css(str) {
  if (!str) return undefined;
  const hit = cache.get(str);
  if (hit) return hit;
  const decls = {};
  str.split(';').forEach((decl) => {
    const i = decl.indexOf(':');
    if (i < 0) return;
    const k = decl.slice(0, i).trim();
    const val = decl.slice(i + 1).trim();
    if (!k) return;
    decls[k] = val;
  });
  const out = {};
  Object.entries(theme(decls)).forEach(([k, val]) => {
    out[k.startsWith('--') ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = val;
  });
  cache.set(str, out);
  return out;
}

// Style plus a data-s attribute holding the raw style text. Some hover rules in the
// prototypes match on the style text (e.g. [style*="background: #18181B"]); the
// stylesheets here match the same text on data-s instead.
export function sx(str) {
  return { style: css(str), 'data-s': str };
}
