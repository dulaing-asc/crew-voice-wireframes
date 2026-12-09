# Interface icons

A quiet line set for icon buttons, links, inputs, table actions and status pills. It does the work in dense HR screens and stays out of the illustrations' way.

## Rules

- 24px grid, 2px padding, live area 20px. Optical weight matched, not box-filled.
- 2px stroke, round caps and joins, matching Bricolage's soft terminals. 1.75px at 16px, never thinner.
- One colour. The files are saved in ink (`#12343b`) so they show as images; in code, inline the path with `stroke="currentColor"` (the `cv-icon` class) so the icon takes its text colour and dark mode just works.
- Pair with words. Status icons sit next to their label; colour is never the only signal.
- No eyes. Privacy is shown with a lock or shield, never an eye or "eye-off". Nobody is watching, so we don't draw it.
- Every icon button has a label and a tooltip. Touch targets at least 44px; 32px only for dense desktop rows.

## The set (45)

Places and objects: `home`, `share`, `inbox`, `survey`, `report`, `lock`, `crew`, `bell`, `calendar`, `clock`, `chart`, `archive`, `idea`, `theme`.
Actions: `search`, `filter`, `sort`, `plus`, `close`, `check`, `edit`, `delete`, `more`, `send`, `attach`, `export`, `copy`, `reply`, `link`, `external`, `settings`, `sign-out`, `thumbs-up`.
Navigation: `back`, `forward`, `chevron-down`, `chevron-right`.
Feedback and states: `info`, `warning`, `help`, `question`, `pause`, `new`, `dark`, `light`.
