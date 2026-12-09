// Data and helpers for IT2-HR-Surveys.
export const TODAY = new Date(2026, 11, 3);
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function iso(d) { const m = d.getMonth() + 1, dd = d.getDate(); return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dd < 10 ? '0' : '') + dd; }
export function parse(s) { const p = (s || '').split('-'); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null; }
export function fmt(s) { const d = parse(s); return d ? WD[d.getDay()] + ' ' + d.getDate() + ' ' + MO[d.getMonth()] + (d.getFullYear() !== 2026 ? ' ' + d.getFullYear() : '') : ''; }
export function addDays(s, n) { const d = parse(s) || new Date(TODAY); d.setDate(d.getDate() + n); return iso(d); }
export const IC = { cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', refresh: 'M20 11a8 8 0 1 0-2 6M20 4v7h-7', chart: 'M4 20V10M10 20V4M16 20v-8M3 20h18', pencil: 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3', inbox: 'M4 13h4l2 3h4l2-3h4M4 13l2-8h12l2 8v6H4z', topics: 'M3 12V4h8l9 9-8 8zM7 8h.01', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', clip: 'M8 4h8v3H8zM6 6h2M16 6h2v14H6V6M9 11h6M9 15h4' };
export const MIN = 7; // results stay hidden until this many people have answered
export const KIND = { rating: 'Rating', choice: 'Single choice', yesno: 'Yes or no', text: 'Written answer' };
const LEAVE_TEXTS = ['How does carry-over work for days not used by December?', 'It would help to have examples for part-time staff.', 'Clear overall, thanks for the FAQ.', 'Not sure how public holidays in Sweden and Sri Lanka are counted.', 'Can sick days and leave days be combined?', 'The approval steps for long leave are a bit unclear.', 'What happens to leave booked before the change?', 'A one-page summary would be easier than the full document.', 'How far ahead do we need to apply for summer leave?', 'Parental leave section could use more detail.', 'Does the new system show my remaining days?', 'Who approves leave when my manager is away?', 'Unclear if half days are still possible.', 'The policy is fine, the old system was the problem.', 'Can unused days be paid out?', 'Please explain how leave works during notice period.', 'More clarity on emergency leave would help.', 'I like that the rules are now the same for everyone.', 'How are bank holidays handled for remote staff?', 'Is there a limit on consecutive days?', 'The examples in the FAQ helped a lot.', 'Not sure where to find the policy after today.', 'Would be good to know when the system goes live.'];
const PARTY_TEXTS = ['More vegetarian options, please.', 'Start a bit earlier so people with kids can stay longer.', 'The band was great, keep them!', 'A quieter corner to talk would help.', 'Shuttle back to town at the end.', 'Loved the photo booth.', 'Maybe a theme next year?', 'Fewer speeches.', 'Invite partners too.', 'Better signs to the venue.', 'More time for food before the music starts.', 'It was the best one yet.'];
export const WORK_TEXTS = [['Sprint planning ate a lot of time.', 'Fine overall.'], ['Too many meetings on Mondays.', 'Better than last month.', 'Releases late in the week are stressful.'], ['Year-end deadlines are piling up.', 'Need help with onboarding work.', 'Good support from the team.'], ['Quieter now.', 'Holiday cover is unclear.']];
export function seed() {
  return [
    { id: 'party', title: 'Year-end party', desc: 'Tell us what you thought of the party.', kind: 'one', status: 'open', scale: 10, start: '2026-11-24', end: '2026-12-08', invited: 80, resp: 23,
      qs: [{ text: 'How would you rate the year-end party?', type: 'rating', counts: [0, 0, 1, 1, 2, 3, 5, 6, 3, 2] }, { text: 'Which part did you enjoy most?', type: 'choice', opts: ['Food', 'Music', 'Venue', 'The people'], counts: [5, 8, 3, 7] }, { text: 'Would you come again next year?', type: 'yesno', counts: [20, 3] }, { text: 'Anything we should change next time?', type: 'text', texts: PARTY_TEXTS }] },
    { id: 'office', title: 'Office move ideas', desc: 'Help us plan the new office.', kind: 'one', status: 'open', scale: 5, start: '2026-11-30', end: null, invited: 80, resp: 12,
      qs: [{ text: 'How happy are you with the new office plan?', type: 'rating', counts: [1, 2, 3, 4, 2] }, { text: 'Anything we should think about?', type: 'text', texts: ['Bike parking.', 'Quiet rooms.', 'Closer to the station would be nice.'] }] },
    { id: 'parking', title: 'Parking spaces', desc: 'Quick check on parking at the office.', kind: 'one', status: 'open', scale: 5, start: '2026-12-02', end: '2026-12-11', invited: 80, resp: 4,
      qs: [{ text: 'How easy is it to find a parking space?', type: 'rating', counts: [1, 1, 1, 1, 0] }, { text: 'Would you use a booking system for spaces?', type: 'yesno', counts: [3, 1] }, { text: 'Anything else about parking?', type: 'text', texts: ['Mornings are the hardest.', 'More bike racks please.'] }] },
    { id: 'xmas', title: 'Christmas lunch poll', desc: 'Help us plan the Christmas lunch.', kind: 'one', status: 'scheduled', scale: 5, start: '2026-12-07', end: '2026-12-11', invited: 80, resp: 0,
      qs: [{ text: 'Which day suits you best for the Christmas lunch?', type: 'choice', opts: ['Thu 17 Dec', 'Fri 18 Dec', 'Mon 21 Dec'], counts: [0, 0, 0] }, { text: 'Will you bring a plus-one?', type: 'yesno', counts: [0, 0] }, { text: 'Any food wishes?', type: 'text', texts: [] }] },
    { id: 'pulse27', title: 'Team pulse 2027', desc: 'A short check every quarter.', kind: 'rec', scale: 5, invited: 66,
      qs: [{ text: 'How motivated do you feel at work?', type: 'rating' }, { text: 'Do you have what you need to do your job?', type: 'yesno' }],
      rounds: [{ start: '2027-01-11', end: '2027-01-22', status: 'scheduled', resp: 0, c: null }] },
    { id: 'bookclub', title: 'Book club interest', kind: 'one', status: 'closed', how: 'Closed early by HR', scale: 5, start: '2026-11-16', end: '2026-11-27', invited: 80, resp: 5,
      qs: [{ text: 'How interested are you in a company book club?', type: 'rating', counts: [0, 1, 1, 2, 1] }, { text: 'Which day suits you best?', type: 'choice', opts: ['Monday', 'Wednesday', 'Friday'], counts: [1, 3, 1] }] },
    { id: 'leave', title: 'New leave policy', kind: 'one', status: 'closed', how: 'Closed on its end date', scale: 5, start: '2026-11-06', end: '2026-11-20', invited: 66, resp: 51,
      qs: [{ text: 'How clear is the new leave policy?', type: 'rating', counts: [2, 4, 10, 20, 15] }, { text: 'Which part matters most to you?', type: 'choice', opts: ['Carry-over', 'Parental leave', 'Booking process', 'Public holidays'], counts: [18, 9, 16, 8] }, { text: 'Is anything in the policy unclear?', type: 'text', texts: LEAVE_TEXTS }, { text: 'Do you know how to request leave in the new system?', type: 'yesno', counts: [39, 12] }] },
    { id: 'canteen', title: 'Canteen menu feedback', kind: 'one', status: 'closed', how: 'Closed on its end date', scale: 5, start: '2026-10-07', end: '2026-10-21', invited: 66, resp: 38,
      qs: [{ text: 'How do you rate the new menu?', type: 'rating', counts: [3, 5, 12, 12, 6] }, { text: 'What would you add?', type: 'text', texts: ['Soup every day.', 'More salads.', 'Friday pizza!'] }] },
    { id: 'hybrid', title: 'Hybrid work check', kind: 'one', status: 'draft', scale: 5, start: null, end: null, invited: 0, resp: 0, edited: '28 Nov', desc: 'How is the hybrid setup working for you?', qs: [{ text: 'How well does the hybrid setup work for you?', type: 'rating', opts: [] }, { text: 'Which office days suit you best?', type: 'choice', opts: ['Monday', 'Wednesday', 'Friday'] }, { text: 'Anything we should change?', type: 'text', opts: [] }] },
    { id: 'workload', title: 'Workload pulse', desc: 'A quick check on how your workload feels.', kind: 'rec', scale: 5, invited: 66,
      qs: [{ text: 'How manageable has your workload been?', type: 'rating' }, { text: 'Do you know who to go to when you need help?', type: 'yesno' }, { text: 'Anything else you want to share?', type: 'text' }],
      rounds: [
        { start: '2026-09-01', end: '2026-09-12', status: 'closed', resp: 44, c: [[3, 8, 12, 15, 6], [32, 12]] },
        { start: '2026-10-01', end: '2026-10-12', status: 'closed', resp: 47, c: [[5, 10, 14, 13, 5], [35, 12]] },
        { start: '2026-11-02', end: '2026-11-13', status: 'closed', resp: 50, c: [[8, 12, 15, 11, 4], [41, 9]] },
        { start: '2026-12-01', end: '2026-12-12', status: 'open', resp: 21, c: [[2, 4, 7, 6, 2], [17, 4]] }] },
    { id: 'wellbeing', title: 'Team wellbeing check', desc: 'How are you doing this month?', kind: 'rec', scale: 10, invited: 66,
      qs: [{ text: 'How are you feeling about work this month?', type: 'rating' }, { text: 'Did you get a good balance between work and rest?', type: 'yesno' }, { text: 'Anything you would like to share?', type: 'text' }],
      rounds: [
        { start: '2026-10-05', end: '2026-10-16', status: 'closed', resp: 40, c: [[0, 1, 2, 3, 6, 8, 9, 7, 3, 1], [28, 12]] },
        { start: '2026-11-09', end: '2026-11-20', status: 'closed', resp: 43, c: [[0, 1, 1, 3, 5, 9, 10, 8, 4, 2], [31, 12]] },
        { start: '2027-01-08', end: '2027-01-19', status: 'scheduled', resp: 0, c: null }] },
    { id: 'joiner', title: 'New joiner check-in', desc: 'How is your first month going?', kind: 'rec', scale: 5, invited: 12,
      qs: [{ text: 'How well has onboarding prepared you?', type: 'rating' }, { text: 'Do you know who your buddy is?', type: 'yesno' }],
      rounds: [
        { start: '2026-09-14', end: '2026-09-25', status: 'closed', resp: 5, c: [[0, 1, 2, 1, 1], [4, 1]] },
        { start: '2026-11-16', end: '2026-11-27', status: 'closed', resp: 9, c: [[0, 1, 3, 3, 2], [8, 1]] }] },
    { id: 'engagement', title: 'Engagement survey', desc: 'Our yearly check on how engaged you feel.', kind: 'rec', scale: 10, invited: 66,
      qs: [{ text: 'How likely are you to recommend Ascentic as a place to work?', type: 'rating' }, { text: 'Do you see yourself working here in two years?', type: 'yesno' }],
      rounds: [
        { start: '2025-11-03', end: '2025-11-21', status: 'closed', resp: 55, c: [[1, 1, 2, 2, 4, 6, 10, 14, 9, 6], [35, 20]] },
        { start: '2026-11-02', end: '2026-11-20', status: 'closed', resp: 58, c: [[0, 1, 1, 2, 3, 5, 10, 15, 13, 8], [41, 17]] }] }
  ];
}
export function blankBuilder() {
  return { mode: 'new', title: 'Team offsite feedback', desc: 'Tell us how the team offsite went, so the next one is even better.', type: 'one', scale: 5, start: addDays(iso(TODAY), 4), end: addDays(iso(TODAY), 15), noEnd: false, draftId: null, editId: null, qsLocked: false,
    qs: [{ text: 'How would you rate the offsite overall?', type: 'rating', opts: [] }, { text: 'Which session was most useful?', type: 'choice', opts: ['Strategy talk', 'Team workshops', 'Customer panel'] }, { text: 'Would you join again next year?', type: 'yesno', opts: [] }, { text: 'Anything we should change next time?', type: 'text', opts: [] }] };
}
export const PRESETS = {
  list: { view: 'list', tab: 'active' }, reports: { view: 'list', tab: 'reports' }
};
export const NOTES = {
  active: '① Tabs: Active, Closed, Drafts. Active holds open and scheduled one-time surveys and every recurring survey, filtered with All / One-time / Recurring. ② Order: open first, then scheduled, then recurring surveys waiting for their next round. ③ Clicking any survey opens its own page first. Back always goes one page back.',
  closed: '① Finished one-time surveys only. A recurring survey keeps all its rounds on its own page, under Active. ② Clicking a closed survey opens its results.',
  drafts: '① Drafts open in the builder where you left off. Save draft is available at every step.',
  setup: '① One-time or recurring. Recurring sets Round 1 only, with the label on the left; later rounds are added on demand from the survey page. ② An opening date in the future publishes it as Scheduled.',
  questions: '① One rating scale per survey (1 to 5 or 1 to 10). ② Answer types: rating, single choice, yes or no, written answer. ③ Questions lock once the survey opens.',
  preview: '① The same full-screen view employees answer in. Click answers and step through.',
  review: '① Summary, then Publish now or Publish and schedule. ② The Teams message comes after publishing, on the success page.',
  done: '① Success page: share the Teams message, then Go to survey or Back to Surveys.',
  edit: '① Edit title and description of a survey that has not opened yet. Questions can be edited only while it has never been open. ② Not possible once a survey or round is open.',
  pageOpen: '① Answered so far, no results until it closes. ② Change closing date or close now. ③ Questions are locked while it is open.',
  pageSched: '① Scheduled: employees can’t see it yet. ② Change dates, open now, or cancel (moves it back to Drafts). ③ Edit survey changes title, description and questions until it opens.',
  pageRec: '① One page per recurring survey: the open or scheduled round on top, Add round when none is open, and every round below. ② Closed rounds open their results.',
  results: '① Response rate and the average. Count per answer for every question; written answers 10 per page. ② Under 7 answers, results stay hidden. ③ Export to Excel or CSV.',
  trends: '① Trends only compare the same questions across closed rounds. The open round joins when it closes.'
};
