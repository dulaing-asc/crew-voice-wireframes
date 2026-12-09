# Crew Voice

Crew Voice is Ascentic's internal anonymous feedback app. This system makes it the place people actually like using to give feedback: light, safe and a little playful, never pressured. It starts from the Lingo experiment (palette, Bricolage Grotesque, a separate handwritten voice for the mascot, pill buttons, soft cards) and tunes it for dense app screens and dark mode.

Status: step 2 of the theme brief (tokens and components), plus the mascot, illustrations and icons from the mascot concepts canvas. Tilde is the lead mascot pending the PO's decision; trust-moment wording is a draft until Yusra's privacy review.

## Personality and voice

Crew Voice sounds like a kind colleague who keeps secrets: warm, honest, a little playful, and serious when it matters.

| Trait | Sounds like | Never sounds like |
|---|---|---|
| Warm | "Thanks for speaking up." | "Your submission has been received." |
| Honest | "HR sees what you write, never your name." | "100% anonymous, guaranteed." |
| Light | "About a minute." | "Complete this mandatory survey." |
| Respectful | "Something serious? Report it privately." | Jokes, emoji or cheering on serious topics |

- Short sentences, everyday words, no HR or legal jargon.
- Say exactly what happens to people's words, at the moment they wonder.
- Collective nudges only: "63% of the crew have answered", never "You haven't answered yet". No streaks, points, badges or personal milestones.
- The mascot speaks in the voice font (`--font-voice`, Shantell Sans). Everything the app itself says is in the UI font (`--font-ui`, Bricolage Grotesque).

## The seriousness dial

Every screen sits at one of three levels. The level decides colour, mascot size and motion.

| Level | Screens | Accent | Mascot | Motion |
|---|---|---|---|---|
| Playful | Home, survey answering, thanks | `primary` (tangerine), `highlight` (butter) | large, expressive, `cv-bubble--lg` | hops and pops, under 2s |
| Friendly | My feedback, surveys list, HR screens | neutral `surface`, `primary` for the one main action | small, in cards and empty states | gentle transitions |
| Calm | Privacy notes, report a concern, report chat | `trust` (lagoon), `trust-soft`, ink | small, still, `cv-mascot--calm` | none: no hops, no confetti |

On calm screens swap `cv-btn` for `cv-btn--trust`, `cv-card` for `cv-card--calm`, and `cv-toast` for `cv-toast--calm`.

## Colour

One palette: the Lingo base. The earlier indigo `#5B6CFF` and peach `#FF9B7A` are retired so the app doesn't drift towards corporate SaaS.

The base colours (`paper`, `butter`, `butter-pale`, `tangerine`, `ink`, `ink-soft`, `lagoon`, `foam`, `rose-pale`, `berry`) are kept as tokens for reference and illustration. Build screens from the semantic tokens, which switch between light and dark:

- **Grounds:** `bg` (page), `surface` (cards, rows, inputs), `surface-raised` (popovers, drawers), `surface-sunken` (wells, table headers, meter tracks).
- **Text:** `text` and `text-muted`. Muted is for metadata and helper lines; use `text` for anything longer than a phrase on `highlight` or `trust-soft`.
- **Playful accent:** `primary` with `on-primary` (ink text in both themes), `primary-edge` for the pressable edge, `primary-text` when tangerine is text.
- **Trust:** `trust` with `on-trust`, `trust-edge`, `trust-text`, `trust-soft`. Lagoon means privacy, progress and calm.
- **Highlight:** `highlight` (welcome cards), `highlight-soft` (selected rows and options).
- **Errors:** `danger-soft` and `danger-text`. Gentle, always with words.
- **Utility:** `border` (hairlines, decorative), `border-strong` (control outlines, 3:1), `focus`, `selected-bg`/`selected-text`, `inverse-bg`/`inverse-text` (toasts), `overlay`.
- **Status pills:** `status-<new|progress|hold|actioned|answered>-bg/-text`, `status-closed-border/-text`.

### Dark mode

Ink surfaces, butter and tangerine accents, lagoon for trust. `bg` is a deeper ink (`#0c2328`) so `surface` (ink `#12343b`) cards still read. Tangerine buttons keep ink text. Lagoon stays as a button fill but its text form lightens to `#5fc4b8`. Selected chips and the focus ring turn butter.

### Contrast

Every text token was checked against every ground it's documented for, in both themes: body text 4.5:1 or more, control outlines and focus 3:1 or more. Status pills pair colour with a marker shape, so no status relies on hue.

## Type

| Role | Family | Token |
|---|---|---|
| UI and headings | Bricolage Grotesque (Google Fonts, variable: opsz, wdth, wght) | `--font-ui` |
| Mascot voice | Shantell Sans (Google Fonts) | `--font-voice`, speech bubbles only |

Load both with `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Shantell+Sans:wght@400..700&display=swap` (the component stylesheet already imports it).

Sizes are smaller than the Lingo landing page because this is an app: `display` 40px (Home and thanks only), `h1` 30, `h2` 24, `h3` 19, `body-lg` 17, `body` 15, `body-sm` 14, `label` 14, `button` 16, `caption` 12. Headings use a narrower width: `font-stretch` 86% for display and h1, 88–90% for h2 and h3, with slight negative tracking. Nothing below 12px.

## Shape, space and depth

- **Radius:** `radius-sm` 10, `radius-md` 16, `radius-lg` 28, `radius-xl` 40, `radius-pill` for buttons, chips, status pills and one-line toasts.
- **Pressable edge:** buttons and chips keep the thicker bottom edge from the wireframes: `edge-press` 4px (md buttons), `edge-press-sm` 3px (sm buttons, chips). It sinks to 2px or 1px while pressed.
- **Spacing:** 8px grid (`space-2` 8 up to `space-16` 64), with `space-1` 4px and `space-3` 12px for tight UI. Dense HR screens use `space-3`/`space-4`; playful screens can open up to `space-12`/`space-16`.
- **Shadows:** `shadow-sm` for cards, chips and bubbles; `shadow-lg` for toasts, dialogs and drawers; `shadow-none` with a `stroke-hair` `border` in dense HR tables.
- **Lines:** `stroke-hair` 1px for dividers, `stroke-control` 1.5px for control outlines.

## Logo

The wordmark is **Bubble o**: "crew voice" in lowercase Bricolage ExtraBold, where the o is an open tangerine speech bubble and the i's dot is a pebble (lagoon on paper, butter on ink). Two outlined files are under **Logo** in the Assets view, one for light grounds and one for dark. Trademark and app-store checks, and a custom redraw of the letters, are still to come before it's final.

## Mascot

A trusted crewmate who listens and keeps secrets. **Tilde** (Round 4 of the concepts) is the mascot we're taking forward; her five poses are in the Assets view under **Mascot**: hello, eyes closed, thumbs-up, thinking and calm. The mascot components already use her.

Tilde started as Lingo's mascot, and brief rule 2 asks for Crew Voice's own character, so she still needs the PO's go-ahead. Every other concept (Otto, Tala, Ulla, Bo, Mio, Tuki, Lumi) is kept under **Mascot alternatives** for that conversation.

- One mascot per screen, at most one speech bubble, one or two short sentences.
- Never watches you write: while someone types, show `tilde-eyes-closed`.
- Calm screens use `tilde-calm`: small, still, no hops.
- Never blocks a task, never appears in HR results or exports, never comments on what someone wrote.

## Illustrations

Warm, chunky drawings of things and the crew together, never one person's score: rounded base shape, a darker bottom lip (echoing the pressable buttons), one shine, a flat ground shadow, and accents only on playful screens. Twelve spot illustrations, four full-screen moments on ink and the speech bubble at each level of the dial are under **Illustrations**, with the rules and where each one goes.

## Iconography

Two families, never mixed inside one control:

- **Navigation icons** (13): colourful little illustrations on a 32px grid for the sidebar, rail and big entry points. Report a concern is always lagoon. No counters or red dots.
- **Interface icons** (45): a quiet line set on a 24px grid, 2px stroke, round caps and joins, one colour (`currentColor` in code). For icon buttons, links, inputs and table actions.
- **Status markers** (6): the 12px markers inside status pills.

No eyes anywhere: privacy is a lock or a shield, never an eye. No emoji in the UI. Each group's guide in the Assets view has the full rules and file names.

## Motion

Ease `cubic-bezier(.2,.7,.2,1)`; spring `cubic-bezier(.3,1.5,.5,1)` for playful pops. Press: 80ms drop of the bottom edge. Mascot loops under 2 seconds. Everything respects `prefers-reduced-motion`: animations stop, presses still change the edge without moving.

## Components

Built so far: `Button` (primary, trust, quiet, text; md and sm), `Chip`, `StatusPill`, `Card` (default, highlight, calm, flat), `MascotMessage`, `EmptyState`, `Toast`. They are plain CSS in `components/bundle.css` with the `cv-` prefix; each folder's README has the markup and rules.

Still to theme from the brief: answer styles (faces, battery, mood map, thumbs, speech bubble), sidebar, drawers, tables with filter popovers.
