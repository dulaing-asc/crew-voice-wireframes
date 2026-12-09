import React from 'react';
import { css, sx } from '../lib/css.js';
import Ico, { Lock } from '../lib/Ico.jsx';

// IT2-E-Surveys: open surveys list, the full-screen answering flow and the thanks page.
const SURVEYS = [
  { id: 'party', title: 'Year-end party', desc: 'Tell us what you thought of the party.', scale: 10, low: 'Not at all', high: 'Loved it',
    qs: [{ t: 'How would you rate the year-end party?', type: 'rating' }, { t: 'Which part did you enjoy most?', type: 'choice', opts: ['Food', 'Music', 'Venue', 'The people'] }, { t: 'Would you come again next year?', type: 'yesno' }, { t: 'Anything we should change next time?', type: 'text' }] },
  { id: 'workload', title: 'Workload pulse', desc: 'A quick check on how your workload feels.', scale: 5, low: 'Not manageable', high: 'Very manageable',
    qs: [{ t: 'How manageable was your workload?', type: 'rating' }, { t: 'Which day works best for team events?', type: 'choice', opts: ['Monday', 'Wednesday', 'Friday'] }, { t: 'Do you have the tools you need?', type: 'yesno' }, { t: 'Anything else you want to share?', type: 'text' }] }
];
const NOTES = {
  list: '① Only open surveys: one card per survey, with Start. No history of answered surveys (not in the requirements, and it adds nothing). ② No closing dates or survey types on the cards.',
  q: '① Answering is full screen: no side menu, one question at a time, Exit top left. ② Next stays grey until you answer; the written answer is optional. ③ On the written question the mascot closes its eyes while you type.',
  thanks: '① Back to Surveys returns to the list. The survey leaves the list once answered.'
};

export default class Surveys extends React.Component {
  constructor(props) {
    super(props);
    const st = props.start || 'list', sid = props.survey || 'party';
    let view = 'list', N = 2, qi = 0, ans = {}, done = [];
    if (st === 'empty') N = 0;
    else if (st === 'intro' || st === 'rating') { view = 'q'; }
    else if (st === 'choice') { view = 'q'; qi = 1; ans = { 0: sid === 'party' ? 8 : 4 }; }
    else if (st === 'yesno') { view = 'q'; qi = 2; ans = sid === 'party' ? { 0: 8, 1: 'Music' } : { 0: 4, 1: 'Wednesday' }; }
    else if (st === 'text') { view = 'q'; qi = 3; ans = sid === 'party' ? { 0: 8, 1: 'Music', 2: 'Yes' } : { 0: 4, 1: 'Wednesday', 2: 'Yes' }; }
    else if (st === 'thanks') { view = 'thanks'; done = [[SURVEYS.filter((x) => x.id === sid)[0].title, 'Dec 2026']]; }
    this.state = { view, N, sid, qi, ans, done, toast: '' };
  }
  componentWillUnmount() { clearTimeout(this._t); }
  render() {
    const s = this.state;
    const openNow = SURVEYS.slice(0, s.N).filter((x) => !s.done.some((d) => d[0] === x.title));
    const sv = SURVEYS.filter((x) => x.id === s.sid)[0] || SURVEYS[0];
    const seg = (on) => 'min-height: 30px; padding: 0 10px; border-radius: 8px; font-size: 12px; cursor: pointer; ' + (on ? 'border: 0; background: #18181B; color: #FFFFFF; font-weight: 700' : 'border: 1.5px solid #D4D4D8; background: #FFFFFF; color: #18181B; font-weight: 500');
    const toList = () => this.setState({ view: 'list' });
    const states = [['None', 0], ['1 open', 1], ['2 open', 2]].map((o) => ({ label: o[0], pressed: s.N === o[1] ? 'true' : 'false', style: seg(s.N === o[1]), pick: () => this.setState({ N: o[1], done: [], view: 'list' }) }));

    // list
    const cards = openNow.map((x) => ({ id: x.id, title: x.title, desc: x.desc, aria: 'Start ' + x.title, start: () => this.setState({ view: 'q', sid: x.id, qi: 0, ans: {} }) }));

    // question
    const i = Math.min(s.qi, sv.qs.length - 1), q = sv.qs[i], a = s.ans[i];
    const setAns = (val) => { const o = Object.assign({}, this.state.ans); o[i] = val; this.setState({ ans: o }); };
    const box = (on) => 'background: ' + (on ? '#18181B' : '#FFFFFF') + '; color: ' + (on ? '#FFFFFF' : '#18181B') + '; border: 2px solid ' + (on ? '#18181B' : '#D4D4D8') + '; cursor: pointer; box-sizing: border-box; ';
    const qBar = 'display: block; height: 100%; border-radius: 999px; background: #18181B; width: ' + Math.round((i + 1) * 100 / sv.qs.length) + '%';
    const qNums = [];
    for (let k = 1; k <= sv.scale; k++) qNums.push({ label: String(k), aria: k + ' out of ' + sv.scale, checked: a === k ? 'true' : 'false', pick: () => setAns(k), style: box(a === k) + 'width: 44px; height: 44px; border-radius: 999px; font-size: 15px; font-weight: 700; padding: 0' });
    const qOpts = (q.opts || []).map((o) => { const on = a === o; return { label: o, checked: on ? 'true' : 'false', pick: () => setAns(o),
      style: 'display: flex; align-items: center; gap: 12px; min-height: 50px; padding: 0 16px; border-radius: 12px; font-size: 16px; font-weight: 600; text-align: left; cursor: pointer; background: #FFFFFF; color: #18181B; border: 2px solid ' + (on ? '#18181B' : '#D4D4D8'),
      dot: 'width: 18px; height: 18px; flex: none; box-sizing: border-box; border-radius: 999px; border: 2px solid #18181B; background: ' + (on ? '#18181B' : '#FFFFFF') + '; box-shadow: inset 0 0 0 3px #FFFFFF' }; });
    const qYN = ['Yes', 'No'].map((o) => { const on = a === o; return { label: o, checked: on ? 'true' : 'false', pick: () => setAns(o), style: box(on) + 'min-width: 110px; min-height: 48px; padding: 0 24px; border-radius: 12px; font-size: 16px; font-weight: 700' }; });
    const qTextVal = typeof a === 'string' && q.type === 'text' ? a : '';
    const mascot = qTextVal ? 'Eyes closed' : 'Mascot';
    const last = i === sv.qs.length - 1, answered = q.type === 'text' || (a !== undefined && a !== null && a !== '');
    const nextLabel = last ? 'Send answers' : 'Next';
    const nextStyle = 'min-height: 44px; padding: 0 26px; border-radius: 999px; border: 0; font-weight: 700; ' + (answered ? 'background: #18181B; color: #FFFFFF; cursor: pointer' : 'background: #E4E4E7; color: #71717A; cursor: not-allowed');
    const next = () => { if (!answered) return; if (last) this.setState({ view: 'thanks', done: [[sv.title, 'Dec 2026']].concat(this.state.done) }); else this.setState({ qi: i + 1 }); };

    const note = NOTES[s.view] || '';
    const full = s.view !== 'list';
    const showNav = !full;
    // Answering takes over the whole screen, also when shown inside the app shell (it covers the shell's side menu).
    const rootStyle = (full ? 'position: fixed; inset: 0; z-index: 40; height: auto; ' : 'position: relative; height: 100vh; min-height: 720px; ') + 'overflow: hidden; background: ' + (full ? '#FFFFFF' : '#F4F4F5') + '; font-family: Inter, system-ui, sans-serif; color: #18181B; display: flex; align-items: stretch';
    const mainStyle = 'flex: 1 1 0; min-width: 0; align-self: stretch; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; box-sizing: border-box; ' + (full ? 'gap: 0; padding: 0; background: #FFFFFF' : 'gap: 18px; padding: 24px 28px');
    const innerStyle = 'width: 100%; display: flex; flex-direction: column; ' + (full ? 'flex: 1 1 auto; min-height: 100%' : 'gap: 18px');
    const noteStyle = 'color: #1F5FAE; font-size: 13px; line-height: 1.4; border-top: 1px dashed #A9C5EC; padding-top: 8px; ' + (full ? 'margin: 0 28px 16px' : 'margin-top: auto; margin-bottom: 52px');

    return (
      <div className="it2v" style={css(rootStyle)}>
        <main style={css(mainStyle)}>
          <div style={css(innerStyle)}>

            {/* LIST: open surveys */}
            {s.view === 'list' && (
              <>
                <section style={css('display: flex; flex-direction: column; gap: 4px; padding: 6px 2px 0')}><h1 style={css('margin: 0; font-size: 30px; letter-spacing: -0.01em')}>Surveys</h1><span style={css('display: flex; align-items: center; gap: 6px; font-size: 15px; color: #3F3F46')}><Lock />Nobody sees who answered, or who didn’t.</span></section>

                {openNow.length > 0 && (
                  <section aria-label="Open surveys" style={css('display: grid; grid-template-columns: repeat(auto-fill, minmax(max(280px, calc(50% - 8px)), 1fr)); gap: 16px')}>
                    {cards.map((c) => (
                      <div key={c.id} style={css('background: #FFFFFF; border: 2px solid #D4D4D8; border-radius: 18px; padding: 20px; display: flex; flex-direction: column; gap: 8px')}>
                        <Ico d="M8 4h8v3H8zM6 6h2M16 6h2v14H6V6M9 11h6M9 15h4" size={22} style={{ flex: 'none' }} /><b style={css('font-size: 18px; font-weight: 700; margin-top: 4px')}>{c.title}</b><span style={css('font-size: 15px; line-height: 1.5; color: #3F3F46')}>{c.desc}</span>
                        <button type="button" onClick={c.start} aria-label={c.aria} {...sx('align-self: flex-start; margin-top: 8px; min-height: 44px; padding: 0 24px; border-radius: 999px; border: 0; background: #18181B; color: #FFFFFF; font-size: 15px; font-weight: 700; cursor: pointer')}>Start</button>
                      </div>
                    ))}
                  </section>
                )}

                {openNow.length === 0 && (
                  <section style={css('border: 2px dashed #D4D4D8; border-radius: 24px; padding: 44px 32px; display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center; background: #FFFFFF')}>
                    <div aria-hidden="true" style={css('width: 110px; height: 110px; padding: 8px; font-size: 12px; border-radius: 999px; border: 2px dashed #A1A1AA; background: #F4F4F5; display: flex; align-items: center; justify-content: center; text-align: center; font-weight: 600; color: #52525B; line-height: 1.3; box-sizing: border-box')}>Mascot resting</div>
                    <h2 style={css('margin: 0; font-size: 22px')}>No surveys open right now</h2>
                    <p style={css('margin: 0; max-width: 440px; color: #3F3F46; line-height: 1.55')}>New ones show up here, on Home and in Teams.</p>
                  </section>
                )}
              </>
            )}

            {/* QUESTION FLOW (full screen) */}
            {s.view === 'q' && (
              <div style={css('flex: 1 1 auto; display: flex; flex-direction: column; min-height: 100%; background: #FFFFFF')}>
                <header style={css('display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; padding: 14px 28px; border-bottom: 1px solid #E4E4E7')}>
                  <button type="button" className="sec" onClick={toList} aria-label="Exit survey" {...sx('justify-self: start; display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 16px 0 12px; border-radius: 999px; border: 2px solid #D4D4D8; background: #FFFFFF; color: #18181B; font-size: 14px; font-weight: 700; cursor: pointer')}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>Exit</button>
                  <span style={css('display: flex; flex-direction: column; align-items: center; gap: 8px')}><b style={css('font-size: 16px; text-align: center')}>{sv.title}</b><span aria-hidden="true" style={css('display: block; width: 220px; max-width: 40vw; height: 6px; border-radius: 999px; background: #E4E4E7; overflow: hidden')}><span style={css(qBar)}></span></span></span>
                  <span style={css('justify-self: end; font-size: 14px; font-weight: 600; color: #52525B; font-variant-numeric: tabular-nums')}>{(i + 1) + ' of ' + sv.qs.length}</span>
                </header>
                <section style={css('flex: 1 1 auto; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 48px 28px')}>
                  <div style={css('width: 100%; max-width: 720px; display: flex; flex-direction: column; gap: 32px')}>
                    <h1 id="qtitle" style={css('margin: 0; font-size: 34px; line-height: 1.25; letter-spacing: -0.01em; text-align: center')}>{q.t}</h1>
                    {q.type === 'rating' && (
                      <div style={css('display: flex; flex-direction: column; align-items: center')}><div style={css('display: inline-flex; flex-direction: column; gap: 8px; max-width: 100%')}>
                        <div role="radiogroup" aria-labelledby="qtitle" style={css('display: flex; gap: 8px; flex-wrap: wrap; justify-content: center')}>{qNums.map((o) => <button key={o.label} type="button" role="radio" className="opt" aria-checked={o.checked} aria-label={o.aria} onClick={o.pick} {...sx(o.style)}>{o.label}</button>)}</div>
                        <div style={css('display: flex; justify-content: space-between; gap: 16px; font-size: 13px; color: #52525B')}><span>{sv.low}</span><span>{sv.high}</span></div>
                      </div></div>
                    )}

                    {q.type === 'choice' && <div role="radiogroup" aria-labelledby="qtitle" style={css('display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 440px; align-self: center')}>{qOpts.map((o) => <button key={o.label} type="button" role="radio" className="opt" aria-checked={o.checked} onClick={o.pick} {...sx(o.style)}><span aria-hidden="true" style={css(o.dot)}></span>{o.label}</button>)}</div>}

                    {q.type === 'yesno' && <div role="radiogroup" aria-labelledby="qtitle" style={css('display: flex; gap: 10px; justify-content: center')}>{qYN.map((o) => <button key={o.label} type="button" role="radio" className="opt" aria-checked={o.checked} onClick={o.pick} {...sx(o.style)}>{o.label}</button>)}</div>}

                    {q.type === 'text' && (
                      <div style={css('display: flex; flex-direction: column; gap: 12px')}>
                        <div style={css('display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; padding: 16px 20px; border-radius: 16px; background: #F4F4F5')}><div aria-hidden="true" style={css('width: 64px; height: 64px; flex: none; padding: 4px; font-size: 11px; background: #FFFFFF; border-radius: 999px; border: 2px dashed #A1A1AA; background: #F4F4F5; display: flex; align-items: center; justify-content: center; text-align: center; font-weight: 600; color: #52525B; line-height: 1.3; box-sizing: border-box')}>{mascot}</div><span style={css('font-size: 14px; line-height: 1.5; color: #3F3F46')}>Keep names and details general if you’d rather not be recognised.</span></div>
                        <textarea aria-labelledby="qtitle" rows={5} placeholder="Type your answer (optional)" value={qTextVal} onChange={(e) => setAns(e.target.value)} style={css('width: 100%; box-sizing: border-box; border: 1.5px solid #A1A1AA; border-radius: 12px; padding: 12px 14px; font-size: 16px; line-height: 1.5; resize: vertical')}></textarea>
                      </div>
                    )}
                  </div>
                </section>
                <footer style={css('display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; padding: 16px 28px; border-top: 1px solid #E4E4E7')}>
                  <span style={css('justify-self: start')}>{i > 0 && <button type="button" className="sec" onClick={() => this.setState({ qi: i - 1 })} {...sx('min-height: 44px; padding: 0 22px; border-radius: 999px; border: 2px solid #D4D4D8; background: #FFFFFF; color: #18181B; font-weight: 700; cursor: pointer')}>Back</button>}</span>
                  <span style={css('display: flex; align-items: center; gap: 6px; font-size: 13px; color: #52525B')}><Lock />Nobody sees who answered, or who didn’t.</span>
                  <button type="button" onClick={next} aria-disabled={answered ? 'false' : 'true'} {...sx('justify-self: end; ' + nextStyle)}>{nextLabel}</button>
                </footer>
              </div>
            )}

            {/* THANKS (full screen) */}
            {s.view === 'thanks' && (
              <section role="status" style={css('flex: 1 1 auto; min-height: 100%; box-sizing: border-box; background: #FFFFFF; padding: 48px 28px; justify-content: center; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 14px')}>
                <div aria-hidden="true" style={css('width: 96px; height: 96px; padding: 6px; font-size: 12px; border-radius: 999px; border: 2px dashed #A1A1AA; background: #F4F4F5; display: flex; align-items: center; justify-content: center; text-align: center; font-weight: 600; color: #52525B; line-height: 1.3; box-sizing: border-box')}>Mascot celebrating</div>
                <h1 style={css('margin: 0; font-size: 28px')}>Thanks for answering!</h1>
                <span style={css('font-size: 16px; line-height: 1.55; color: #3F3F46')}>66% of the crew have answered so far. Results are shared at the monthly meeting.</span>
                <button type="button" onClick={toList} {...sx('margin-top: 4px; min-height: 48px; padding: 0 26px; border-radius: 999px; border: 0; background: #18181B; color: #FFFFFF; font-size: 15px; font-weight: 700; cursor: pointer')}>Back to Surveys</button>
              </section>
            )}

          </div>

          {!!s.toast && <div role="status" className="toast" style={css('position: fixed; left: 50%; bottom: 72px; transform: translateX(-50%); padding: 12px 18px; border-radius: 12px; background: #18181B; color: #FFFFFF; font-size: 14px; z-index: 30')}>{s.toast}</div>}

          <div className="cv-note" style={css(noteStyle)}>{note}</div>

          {showNav && (
            <div role="group" aria-label="Prototype state (not part of the design)" style={css('position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%); z-index: 8; display: flex; align-items: center; gap: 6px; padding: 6px; border: 1.5px dashed #71717A; border-radius: 12px; background: #FFFFFF')}>
              <span style={css('font-size: 12px; font-weight: 700; color: #52525B; padding: 0 6px')}>Open surveys</span>
              {states.map((o) => <button key={o.label} type="button" onClick={o.pick} aria-pressed={o.pressed} {...sx(o.style)}>{o.label}</button>)}
            </div>
          )}
        </main>
      </div>
    );
  }
}
