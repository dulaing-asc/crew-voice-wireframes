# EmptyState

What a list shows when there's nothing in it yet: the mascot (`tilde-thinking`, or `tilde-calm` on serious screens), an honest line, and at most one action.

- Structure: `cv-empty` > `cv-mascot-msg` (bubble above the mascot) > `cv-empty-title` (h3) > `cv-empty-body` > `cv-empty-actions`.
- Surface `surface` with a dashed `border-strong` outline, `radius-lg`, `space-10` padding.
- The bubble carries the trust line ("Only you can see this list."); the title says what's empty in plain words; the body says what will appear and who can see it.
- Use the calm mascot (`cv-mascot--calm`) on serious screens. On "all caught up" states use a rest pose and no action.
- No guilt: "Nothing shared yet", never "You haven't shared any feedback".
