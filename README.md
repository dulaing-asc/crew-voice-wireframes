# Crew Voice · Iteration 2 wireframes

Clickable wireframes for Crew Voice, iteration 2, built with React and Vite. The app holds two prototypes, the **Employee** view and the **HR** view. Switch between them with the **H** / **E** toggle in the top-right corner. The toggle hides while an employee is answering a survey.

The screens are ported from the Claude Design canvas prototypes ("Crew Voice Iteration 2 - Employee prototype" and "Crew Voice Iteration 2 - HR prototype"). They keep the original layout, copy, flows, design notes and prototype state bars. Everything runs in the browser with mock data and no backend. State resets on reload.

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
