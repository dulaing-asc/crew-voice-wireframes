# Mascot: Tilde

Tilde is the main mascot we're taking forward for Crew Voice (Round 4 of the mascot concepts). She's the Lingo character re-cast as a crewmate who listens and keeps secrets: "I listen, and I close my eyes when you write."

**Open decision:** brief rule 2 says Tilde belongs to Lingo and Crew Voice needs its own character. Tilde is the lead option, but the PO still needs to confirm her. The alternatives are in the **Mascot alternatives** group.

## Poses

| File | Pose | Use it for |
|---|---|---|
| `tilde-hello.svg` | Hello, waving | Sign in, welcome back, sign out |
| `tilde-eyes-closed.svg` | Eyes closed, paws folded | Shown while someone types: writing feedback, surveys, reports. She never watches |
| `tilde-thumbs-up.svg` | Thumbs-up | Sent, saved, survey done. Calm, not a party |
| `tilde-thinking.svg` | Waiting / thinking, three dots | Loading, empty states, all caught up |
| `tilde-calm.svg` | Calm: softer lagoon fur, no blush, still | Report a concern, whistleblower and privacy screens |

All files are 400 × 380 with a soft ground shadow. Show them at 48px (cards, rows), 72px (mascot messages, empty states) or 120px+ (Home, thanks), with the `cv-mascot` class and `alt=""` (the speech bubble carries the message).

## Behaviour (from the brief)

- One mascot per screen, at most one speech bubble.
- Switch to `tilde-eyes-closed` the moment someone starts typing on a writing, survey or report screen; back to the previous pose about 1.4s after they stop.
- Calm screens use `tilde-calm` only: small, still, no hops.
- Never in HR results or exports; never comments on what someone wrote.

## Motion (for the build)

The canvas prototype breathes (1.9s loop), blinks every 3–6s, and on hello and thumbs-up the pupils follow the cursor gently. All of it switches off with `prefers-reduced-motion`. These files are the still frames; final loops are planned in Rive or Lottie.
