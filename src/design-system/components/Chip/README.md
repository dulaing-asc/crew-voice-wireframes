# Chip

Pill-shaped toggles for filters and quick choices, with a small 3px pressable edge.

- Use `aria-pressed` for filter chips (several can be on) and `role="radio"` + `aria-checked` inside a `radiogroup` for single choice.
- Unselected: `surface` with a `border-strong` outline and a matching 3px edge (`edge-press-sm`). Selected: `selected-bg` with `selected-text` (ink in light, butter in dark) and a `selected-edge` edge, a deeper shade of the fill. The edge is a solid offset shadow, so it follows the pill curve and tucks in at both ends.
- Optional count: `cv-chip-count`. Optional 16px leading icon.
- Group in `cv-chip-group` (gap `space-2`).
- Keep labels to one or two words. Chips never carry status: that's what `StatusPill` is for.

The consumer provides the button element, its pressed state, and the label.
