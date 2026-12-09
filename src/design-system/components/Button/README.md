# Button

Pill buttons with a pressable bottom edge: the solid edge from the wireframes sinks to 2px when pressed, so the button feels like a real key. The edge is a solid offset shadow (`box-shadow: 0 <edge> 0 <edge colour>`), not a bottom border, so it follows the whole pill curve and tucks in cleanly at both ends. It sits outside the button box: leave at least 4px below a button.

## Variants

| Class | Use | Tokens |
|---|---|---|
| `cv-btn` | The one main action on a screen: Share feedback, Answer survey, Send. Playful and friendly levels. | `primary`, `primary-hover`, `primary-edge`, `on-primary` |
| `cv-btn cv-btn--trust` | The main action on calm screens: Report a concern, privacy notes, report chat. Replaces tangerine there. | `trust`, `trust-hover`, `trust-edge`, `on-trust` |
| `cv-btn cv-btn--quiet` | Secondary actions next to a primary: Maybe later, Cancel, Filter. | `surface`, `border-strong`, `highlight-soft` |
| `cv-text-btn` | Low-weight links inside cards and lists. `--trust` for privacy links. | `text`, `trust-text`, underline in `primary` on hover |

Sizes: default is 48px tall (`button` type style, `space-6` padding, `edge-press` 4px). `cv-btn--sm` is 40px (`label` style, `space-5`, `edge-press-sm` 3px), for dense HR screens and cards. `cv-btn--block` fills its container.

## Rules

- One primary per view. Never a tangerine button on a calm screen: use `--trust`.
- Labels are verbs in everyday words: "Send feedback", not "Submit". No exclamation marks.
- `disabled` drops to `surface-sunken` with muted text and a flat edge. Prefer explaining what's missing over disabling.
- Pressed state: `:active` or `.is-pressed`. The press is a 2px drop; with reduced motion the edge still shrinks but nothing moves.
- Focus: 3px `focus` ring, 3px offset.

## The consumer provides

A `<button>` (or `<a>` for navigation) with text; an optional 20px stroke icon (`cv-icon`, 2px stroke) before the label.
