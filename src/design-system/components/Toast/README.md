# Toast

A short confirmation that appears at the bottom of the screen and leaves on its own.

| Class | Use | Tokens |
|---|---|---|
| `cv-toast` | Default: Sent, Saved. Inverse of the page. | `inverse-bg`, `inverse-text`, `inverse-accent`, `shadow-lg` |
| `cv-toast--calm` | Confirmations on calm screens (report sent) | `trust-soft`, `trust-text` icon |
| `cv-toast--error` | Something failed; always says the words are safe and offers a retry | `danger-soft`, `danger-text` icon |

- Position with `cv-toast-region` (fixed, bottom centre, 24px up).
- `role="status"` for confirmations, `role="alert"` for errors. Stay 4–6 seconds; errors stay until dismissed or retried.
- One line, one optional action (`cv-toast-action`). No emoji, no cheering on serious screens.
- Copy says what happened to their words: "Sent. HR sees your message, never your name."
