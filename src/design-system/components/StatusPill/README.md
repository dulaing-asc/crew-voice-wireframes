# StatusPill

Read-only pills that show where a piece of feedback stands: New, In progress, On hold, Actioned, Answered, Closed.

| Status | Class | Look | Marker | Meaning shown to employees |
|---|---|---|---|---|
| New | `cv-status` | butter fill, ink text | filled dot (tangerine) | HR hasn't opened it yet |
| In progress | `cv-status--progress` | foam fill, lagoon-deep text | half-filled circle | HR is looking into it |
| On hold | `cv-status--hold` | warm grey fill, ink-soft text | pause bars | Waiting on something; not forgotten |
| Actioned | `cv-status--actioned` | solid lagoon, white text | tick | Something changed because of it |
| Answered | `cv-status--answered` | tangerine-pale fill, dark tangerine text | speech bubble | HR has replied |
| Closed | `cv-status--closed` | outline only, muted text | dash | Finished; the quietest pill |

Tokens: `status-<name>-bg`, `status-<name>-text`, `status-new-dot`, `status-closed-border`, `status-closed-text`. Type: `caption` (12px, 600).

## Rules

- Always keep the marker: colour plus shape, never colour alone. All text passes 4.5:1 in both themes.
- Actioned is the only solid pill so a real change stands out in a list; Closed is the only unfilled one so finished items recede.
- Status words are fixed; don't invent new ones per screen.
- Inside HR tables, pills sit in their own column, left-aligned.
