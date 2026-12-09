# Crew Voice · Iteration 2 wireframes

Clickable hi-fi prototype of Crew Voice, iteration 2, built with React and Vite and themed with the Crew Voice design system. The app holds two prototypes, the **Employee** view and the **HR** view. Switch between them with the **H** / **E** toggle in the top-right corner. The sun / moon button next to it switches dark mode. Both hide while an employee is answering a survey.

The screens are ported from the Claude Design canvas prototypes ("Crew Voice Iteration 2 - Employee prototype" and "Crew Voice Iteration 2 - HR prototype"). They keep the original layout, copy, flows, design notes and prototype state bars, and use the design system's colours, type, pill buttons, mascot, illustrations and navigation icons. Everything runs in the browser with mock data and no backend. State resets on reload.

## Getting started

You need Node.js 18 or later.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Starts the dev server with hot reload     |
| `npm run build`   | Builds a production bundle into `dist/`   |
| `npm run preview` | Serves the production build locally       |

## What's in it

### Employee

- **Home:** greeting, a band for open surveys, and the Share feedback and Report a concern (coming soon) tiles.
- **Share feedback:** pick Question, Idea or suggestion, or Comment or concern, write a message and send it. Sent items show up in My voice.
- **My voice:** your own feedback with an All/Unread filter. Opening an item shows HR's reply or its Seen/Sent status.
- **Surveys:** the open surveys, a full-screen answering flow (rating, single choice, yes/no, written answer) and a thanks page.

### HR

- **Feedback:** an inbox grouped by month with pinned items, tabs, type and month filters, bulk actions (add to topic, pin, export) and a drawer for replying to questions or changing the topic.
- **Topics:** topic cards, a page per topic, and dialogs to create, rename and delete topics.
- **Surveys:** Active, Closed and Drafts lists, a 4-step builder (details, questions, preview, publish), a success page with a Teams message, a page per survey (change dates, close, cancel, add rounds) and results with trends.
- **Reports and Trends:** trends across the rounds of recurring surveys, with KPIs, charts, a round-by-round table and download options. Hidden when the demo bar is set to "HR" instead of "HR Admin".

The dashed "Prototype state" bars and the blue notes belong to the wireframes. They switch demo states and explain design decisions. They are not part of the product UI.

## Design system

The Crew Voice design system is copied as is into `src/design-system/`. It holds the tokens (`tokens.css`, `tokens.json`), the component stylesheet (`components/bundle.css`), the assets (logo, Tilde mascot, illustrations, navigation and interface icons, status markers) and its docs (`README.md`, `api/`, `components/*/README.md`).

How it is applied:

- `src/main.jsx` loads `tokens.css` and `components/bundle.css`. `index.html` loads Bricolage Grotesque for the UI and Shantell Sans for the mascot's voice.
- `src/lib/theme.js` runs inside `css()` and maps the wireframe greys to semantic tokens (`--bg`, `--surface`, `--text`, `--border` and so on). It also restyles a few patterns:
  - dark pill buttons become primary tangerine pills with a pressable edge
  - outlined pills become quiet buttons and chips
  - progress fills become lagoon
  - menus become raised surfaces with a shadow
- `src/lib/brand.jsx` wraps the logo, navigation icons, Tilde poses and spot illustrations. Tilde closes her eyes while someone types in Share feedback.
- The blue notes and prototype state bars keep their wireframe blue, so they stay visibly separate from the product UI.
- **Dark mode:** the sun / moon button next to the H / E toggle switches it. It sets `data-theme` on `<html>`, and `tokens.css` swaps the semantic tokens under `[data-theme="dark"]`. The first visit follows the system setting, and the choice is remembered in the browser. The logo switches to its on-ink version.

## Project structure

```
src/
  App.jsx              HR / Employee toggle (H / E)
  main.jsx             Entry point
  index.css            Global styles and the toggle
  lib/
    css.js             Turns the prototypes' inline CSS strings into React style objects
    Ico.jsx            Shared stroke icons
    roleToggle.js      Context that lets a screen hide the H / E toggle
    theme.js           Maps wireframe colours to design system tokens
    brand.jsx          Logo, navigation icons, mascot and illustrations
  design-system/       Crew Voice design system (tokens, components, assets, docs)
  employee/
    EmployeeApp.jsx    Employee shell: side menu and routing between screens
    Home.jsx
    Share.jsx
    MyVoice.jsx
    Surveys.jsx
    employee.css
  hr/
    HRApp.jsx          HR shell
    Feedback.jsx       Side menu, Feedback inbox and Topics; loads Surveys and Reports
    Surveys.jsx        Surveys, builder, survey pages, results, Reports and Trends
    surveysData.js     Mock survey data and date helpers
    hr.css
```

## Notes

- Styles are written as inline CSS strings, copied from the source prototypes, and converted with `css()` in `src/lib/css.js`. Hover rules that match on style text use a `data-s` attribute set by `sx()`.
- The Serious concerns and Action items screens from the source files are hidden in this iteration, so they are not included.
- "Today" in the HR survey data is fixed to 3 Dec 2026, so dates and Scheduled/Open states stay consistent.
