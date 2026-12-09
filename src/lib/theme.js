// Crew Voice theme layer.
//
// The screens keep the wireframes' inline style strings. theme() takes the parsed
// declarations of one style string and swaps the wireframe greys for the design
// system's semantic tokens (src/design-system/tokens.css). It also turns the
// wireframe's pill buttons into the design system's pressable pills:
//   - dark filled pills become primary (tangerine, ink text, pressable edge)
//   - outlined pills become quiet buttons or chips (border-strong edge)
//   - selected outlined pills become selected chips (ink, deeper edge)
// The blue annotation styles (#1F5FAE, #A9C5EC, #F8FBFF) are left alone: the
// notes and prototype state bars are not part of the product UI.

const TEXT = {
  '#18181B': 'var(--text)',
  '#27272A': 'var(--text)',
  '#3F3F46': 'var(--text-muted)',
  '#52525B': 'var(--text-muted)',
  '#71717A': 'var(--text-muted)',
  '#A1A1AA': 'var(--text-muted)',
  '#D4D4D8': 'color-mix(in srgb, var(--selected-text) 80%, transparent)',
  '#E4E4E7': 'color-mix(in srgb, var(--selected-text) 80%, transparent)',
  '#FFFFFF': 'var(--selected-text)'
};
const FILL = {
  '#18181B': 'var(--selected-bg)',
  '#27272A': 'var(--selected-bg)',
  '#3F3F46': 'var(--text-muted)',
  '#52525B': 'var(--text-muted)',
  '#71717A': 'var(--text-muted)',
  '#A1A1AA': 'var(--border-strong)',
  '#D4D4D8': 'var(--surface-sunken)',
  '#E4E4E7': 'var(--surface-sunken)',
  '#ECECEE': 'var(--highlight-soft)',
  '#F4F4F5': 'var(--surface-sunken)',
  '#FAFAFA': 'var(--bg)',
  '#FFFFFF': 'var(--surface)'
};
const LINE = {
  '#18181B': 'var(--text)',
  '#27272A': 'var(--text)',
  '#3F3F46': 'var(--border-strong)',
  '#52525B': 'var(--border-strong)',
  '#71717A': 'var(--border-strong)',
  '#A1A1AA': 'var(--border-strong)',
  '#D4D4D8': 'var(--border)',
  '#E4E4E7': 'var(--border)',
  '#F4F4F5': 'var(--border)',
  '#FFFFFF': 'var(--surface)'
};

const NOTE = {
  '#1F5FAE': 'var(--note)',
  '#A9C5EC': 'var(--note-line)',
  '#F8FBFF': 'var(--note-bg)'
};

const swap = (v, map) => v.replace(/#[0-9a-f]{6}\b/gi, (h) => map[h.toUpperCase()] || h);
const is = (v, hex) => (v || '').trim().toUpperCase() === hex;

export function theme(d) {
  const o = { ...d };
  const bg = d.background || d['background-color'] || '';
  const bgKey = d.background !== undefined ? 'background' : 'background-color';
  const border = d.border || '';
  const pill = /999px/.test(d['border-radius'] || '');
  const h = parseFloat(d['min-height'] || d.height || '0') || 0;
  const noBorder = !border || /^(0|none)$/.test(border.trim());
  const clickable = /pointer/.test(d.cursor || '') || /none/.test(d['text-decoration'] || '');
  const darkBg = is(bg, '#18181B');
  const isRoot = /Inter/.test(d['font-family'] || '');

  // Colours first, by role.
  Object.keys(o).forEach((k) => {
    const v = o[k];
    if (typeof v !== 'string' || (!v.includes('#') && !v.includes('rgba'))) return;
    if (k === 'color') o[k] = swap(v, TEXT);
    else if (k === 'background' || k === 'background-color') o[k] = swap(v, FILL);
    else if (k.startsWith('border') || k.startsWith('outline') || k === 'box-shadow') o[k] = swap(v, LINE);
    if (k === 'box-shadow' && /rgba\(0,\s*0,\s*0/.test(v)) o[k] = 'var(--shadow-lg)';
    if ((k === 'background' || k === 'background-color') && /rgba\(24,\s*24,\s*27/.test(v)) o[k] = 'var(--overlay)';
  });

  if (isRoot) {
    o['font-family'] = 'var(--font-ui)';
    if (is(bg, '#F4F4F5') || is(bg, '#FFFFFF')) o[bgKey] = 'var(--bg)';
  }

  if (pill && h >= 36 && darkBg && is(d.color, '#FFFFFF') && noBorder) {
    // Primary pill button.
    o[bgKey] = 'var(--primary)';
    o.color = 'var(--on-primary)';
    o['box-shadow'] = '0 ' + (h >= 44 ? 'var(--edge-press)' : 'var(--edge-press-sm)') + ' 0 var(--primary-edge)';
    o['--cv-press'] = h >= 44 ? '2px' : '1px';
    o['--cv-primary'] = '1';
  } else if (pill && h >= 28 && darkBg && /solid/.test(border)) {
    // Selected chip.
    o.border = border.replace(/#18181B/i, 'var(--selected-bg)');
    o['box-shadow'] = '0 var(--edge-press-sm) 0 var(--selected-edge)';
    o['--cv-press'] = '1px';
  } else if (pill && h >= 28 && clickable && /solid/.test(border) && !/#E4E4E7/i.test(border) && !darkBg) {
    // Quiet pill button or unselected chip.
    o.border = 'var(--stroke-control) solid var(--border-strong)';
    if (!bg || is(bg, '#FFFFFF')) o[bgKey] = 'var(--surface)';
    o['box-shadow'] = '0 var(--edge-press-sm) 0 var(--border-strong)';
    o['--cv-press'] = '1px';
    o['--cv-quiet'] = '1';
  } else if (darkBg) {
    // Other dark fills: progress fills and chart dots go lagoon; the rest stay ink.
    const w = parseFloat(d.width || '0') || 0;
    if (d.height === '100%') o[bgKey] = 'var(--trust)';
    else if (pill && w > 0 && w <= 12) o[bgKey] = 'var(--trust)';
  }

  // Floating panels (menus, popovers): raised surface and a soft shadow instead of an ink outline.
  if (/solid #18181B/i.test(border) && d.position === 'absolute' && /calc\(100%/.test(d.top || '')) {
    o.border = 'var(--stroke-hair) solid var(--border)';
    o['box-shadow'] = 'var(--shadow-lg)';
    o[bgKey] = 'var(--surface-raised)';
  }

  // Selected option cards: butter-pale with the ink outline.
  if (/solid #18181B/i.test(border) && is(bg, '#F4F4F5')) o[bgKey] = 'var(--highlight-soft)';

  // Annotation blues: still blue, but switch with the theme (see index.css).
  Object.keys(o).forEach((k) => { if (typeof o[k] === 'string' && o[k].includes('#')) o[k] = swap(o[k], NOTE); });

  return o;
}

// For SVG presentation attributes (stroke="#52525B"), which can't take var() everywhere:
// returns a style object that applies the token instead.
export function svgTone(hex) {
  const v = hex && TEXT[hex.toUpperCase()];
  return v || null;
}
