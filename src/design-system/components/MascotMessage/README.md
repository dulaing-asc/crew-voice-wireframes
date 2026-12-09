# MascotMessage

The mascot speaking: a mascot slot plus one speech bubble with a tail, written in the voice font (Shantell Sans). The app's own text never uses this font.

## Parts

- `cv-mascot` (72px), `--sm` (48px), `--lg` (120px), on an `<img>` of a Tilde pose from the **Mascot** asset group, with `alt=""` (the bubble carries the message). Pick the pose by moment: `tilde-thumbs-up` for thanks and crew milestones, `tilde-eyes-closed` on writing screens, `tilde-thinking` in empty states and loading, `tilde-calm` on calm screens, `tilde-hello` on sign in.
- `cv-bubble` (`voice`, 16/22) or `cv-bubble--lg` (`voice-lg`, 20/26). Tail on the bottom-left, pointing at the mascot.
- `cv-mascot-msg` lays them out; `cv-mascot-card` puts them on `highlight` (playful) or, with `--calm`, on a plain bordered surface.

## The seriousness dial

| Level | Where | Setup |
|---|---|---|
| Playful | Home, survey answering, thanks | `cv-mascot-card`, mascot default or `--lg`, `cv-bubble--lg`; hops allowed |
| Friendly | My feedback, surveys list, HR screens | bare `cv-mascot-msg`, `cv-mascot--sm`, `cv-bubble` |
| Calm | Privacy notes, report a concern, report chat | `cv-mascot-card--calm` + `cv-mascot-msg--calm`, `cv-mascot--sm cv-mascot--calm`; still, no celebration, lagoon not tangerine |

## Rules (from the brief)

- One mascot per screen, at most one bubble at a time; one or two short sentences.
- Never watches someone write: on writing, survey or report screens it covers its eyes or looks away while they type.
- Never blocks a task, never appears in HR results or exports, never comments on what someone wrote.
- Bubbles say exactly what happens to people's words at the moment they wonder. Trust-moment wording is a draft until Yusra's privacy review.
