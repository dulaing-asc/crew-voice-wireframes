# Status markers

The 12px markers inside the status pills, one per status, each drawn in its pill's light-mode text colour: `status-new` (filled dot), `status-in-progress` (half circle), `status-on-hold` (pause bars), `status-actioned` (tick; lagoon here, white inside the solid pill), `status-answered` (speech bubble), `status-closed` (dash).

Inside a pill the marker uses the pill's text colour via `currentColor` (see the StatusPill component). Always keep the marker: status is never shown by colour alone.
