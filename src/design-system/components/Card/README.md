# Card

Soft surfaces that hold one thing: a survey, an update, a privacy note, a feedback item.

| Class | Use | Tokens |
|---|---|---|
| `cv-card` | Default: surveys, updates in lists | `surface`, `radius-lg`, `space-6`, `shadow-sm` |
| `cv-card--highlight` | Welcome and HR update cards on Home (playful) | `highlight`, no shadow |
| `cv-card--calm` | Privacy notes, report-a-concern info (calm) | `trust-soft`, no shadow |
| `cv-card--flat` | Dense HR lists and table rows | `surface`, `stroke-hair` `border`, `radius-md`, `space-4`, `shadow-none` |
| `cv-card--interactive` | Whole card is a link; lifts to `shadow-lg` | add to any of the above |

Parts: `cv-card-eyebrow` (caption, muted), `cv-card-title` (h3), `cv-card-body` (body, muted), `cv-card-foot` (actions and pills), `cv-meter` + `cv-collective` for collective progress.

## Rules

- Progress is collective only: "63% of the crew have answered". Never "You haven't answered yet", never personal streaks or badges.
- Text on `highlight` and `trust-soft` uses `text`, not `text-muted`, for body lines longer than a few words.
- HR screens use `--flat`: borders, not shadows.
