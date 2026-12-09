import React from 'react';
import { css } from '../lib/css.js';
import Ico from '../lib/Ico.jsx';

// IT2-E01: Employee Home (shown inside the shell, so no side menu of its own).
const SURVEYS = [
  { name: 'Year-end party', sub: 'Tell us what you thought' },
  { name: 'Workload pulse', sub: 'About your week' }
];
const START = { default: [1, 1], quiet: [0, 0], busy: [2, 2], first: [0, 0] };

export default class Home extends React.Component {
  constructor(props) {
    super(props);
    const st = START[props.start || 'default'] || START.default;
    this.state = { S: st[0], U: st[1], toast: '', F: props.start === 'first' };
  }
  componentDidMount() { this.tell(); }
  componentDidUpdate() { this.tell(); }
  componentWillUnmount() { clearTimeout(this._t); }
  tell() {
    const s = this.state, k = s.S + '/' + s.U;
    if (k === this._k) return;
    this._k = k;
    if (typeof this.props.onState === 'function') this.props.onState({ S: s.S, U: s.U });
  }
  say(msg) { this.setState({ toast: msg }); clearTimeout(this._t); this._t = setTimeout(() => { this.setState({ toast: '' }); }, 2400); }
  render() {
    const s = this.state;
    const hasGo = typeof this.props.onGo === 'function';
    const go = (t) => (e) => { if (!hasGo) return; if (e && e.preventDefault) e.preventDefault(); this.props.onGo(t); };
    const seg = (on) => 'min-height: 24px; padding: 0 9px; border-radius: 999px; font-size: 11px; cursor: pointer; ' + (on ? 'background: #1F5FAE; color: #FFFFFF; border: 1px solid #1F5FAE; font-weight: 700' : 'background: #FFFFFF; color: #1F5FAE; border: 1px solid #A9C5EC; font-weight: 500');
    const helloTitle = s.F ? 'Welcome to Crew Voice!' : 'Hi again!';
    const helloSub = s.F ? 'A safe place to be heard. What would you like to do?' : 'What’s on your mind today?';
    const vOpts = ['Returning', 'First visit'].map((l, i) => { const on = (i === 1) === !!s.F; return { label: l, pressed: on ? 'true' : 'false', style: seg(on), pick: () => this.setState(i === 1 ? { F: true, U: 0, S: 0 } : { F: false }) }; });
    const sOpts = ['None', '1 open', '2 open'].map((l, i) => ({ label: l, pressed: s.S === i ? 'true' : 'false', style: seg(s.S === i), pick: () => this.setState(i > 0 ? { S: i, F: false } : { S: i }) }));
    const uOpts = ['Nothing new', '1 new reply', '2 updates'].map((l, i) => ({ label: l, pressed: s.U === i ? 'true' : 'false', style: seg(s.U === i), pick: () => this.setState(i > 0 ? { U: i, F: false } : { U: i }) }));
    const bandTitle = s.S === 1 ? 'A survey is open' : '2 surveys are open';
    const surveys = SURVEYS.slice(0, s.S).map((v, i) => ({ name: v.name, sub: v.sub, go: go('survey:' + (i ? 'workload' : 'party')), aria: 'Start ' + v.name }));
    const segGroup = (label, opts) => (
      <div role="group" aria-label={label} style={css('display: flex; align-items: center; gap: 4px; flex-wrap: wrap')}>
        <span style={css('margin-right: 2px')}>{label}</span>
        {opts.map((o) => <button key={o.label} type="button" onClick={o.pick} aria-pressed={o.pressed} style={css(o.style)}>{o.label}</button>)}
      </div>
    );
    return (
      <div className="it2e eh" style={css('position: relative; height: 100vh; min-height: 720px; overflow: hidden; background: #F4F4F5; font-family: Inter, system-ui, sans-serif; color: #18181B; display: flex; align-items: stretch')}>
        <main style={css('flex: 1 1 0; min-width: 0; align-self: stretch; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 18px; padding: 24px 28px; box-sizing: border-box')}>
          <div style={css('width: 100%; max-width: 980px; display: flex; flex-direction: column; gap: 18px')}>

            <section aria-label="Welcome" style={css('display: flex; align-items: center; gap: 20px; padding: 6px 2px')}>
              <div aria-hidden="true" style={css('width: 96px; height: 96px; flex: none; border-radius: 24px; border: 2px dashed #A1A1AA; background: #E4E4E7; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; color: #52525B')}>Mascot</div>
              <div style={css('display: flex; flex-direction: column; gap: 4px')}><h1 style={css('margin: 0; font-size: 34px; line-height: 1.15; letter-spacing: -0.02em')}>{helloTitle}</h1><span style={css('font-size: 17px; color: #3F3F46')}>{helloSub}</span></div>
            </section>

            {s.S > 0 && (
              <section aria-label="Open surveys" style={css('background: #18181B; color: #FFFFFF; border-radius: 20px; padding: 18px 20px; display: flex; flex-direction: column; gap: 10px')}>
                <h2 style={css('margin: 0; font-size: 17px; font-weight: 700')}>{bandTitle}</h2>
                {surveys.map((sv) => (
                  <div key={sv.name} style={css('display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 10px 0; border-top: 1px solid #3F3F46; flex-wrap: wrap')}>
                    <span style={css('display: inline-flex; align-items: center; gap: 10px; font-size: 16px')}><Ico d="M8 4h8v3H8zM6 6h2M16 6h2v14H6V6M9 11h6M9 15h4" style={{ flex: 'none' }} /><b style={css('font-weight: 600')}>{sv.name}</b><span style={css('color: #D4D4D8')}>· {sv.sub}</span></span>
                    <a href="#" onClick={sv.go} aria-label={sv.aria} style={css('min-height: 40px; padding: 0 20px; display: inline-flex; align-items: center; border-radius: 999px; background: #FFFFFF; color: #18181B; text-decoration: none; font-size: 15px; font-weight: 700')}>Start</a>
                  </div>
                ))}
              </section>
            )}

            <section aria-label="What would you like to do?" style={css('display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px')}>
              <a href="#" onClick={go('share')} className="tile" style={css('min-height: 150px; box-sizing: border-box; padding: 22px; border: 2px solid #D4D4D8; border-radius: 20px; background: #FFFFFF; text-decoration: none; color: #18181B; display: flex; flex-direction: column; justify-content: space-between; gap: 14px')}><Ico d="M4 5h16v11H8l-4 4z" size={28} /><span style={css('display: flex; flex-direction: column; gap: 4px')}><b style={css('font-size: 20px; font-weight: 700')}>Share feedback</b><span style={css('font-size: 15px; color: #3F3F46')}>A question, idea or concern</span></span></a>
              <div aria-disabled="true" style={css('min-height: 150px; box-sizing: border-box; padding: 22px; border: 2px dashed #D4D4D8; border-radius: 20px; background: #FAFAFA; color: #52525B; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; cursor: default')}><span style={css('display: flex; justify-content: space-between; align-items: flex-start; gap: 8px')}><Ico d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM12 11v3M12 9h.01" size={28} /><span style={css('font-size: 12px; font-weight: 600; color: #52525B')}>Coming soon</span></span><span style={css('display: flex; flex-direction: column; gap: 4px')}><b style={css('font-size: 20px; font-weight: 700')}>Report a concern</b><span style={css('font-size: 15px; color: #52525B')}>Serious and private</span></span></div>
            </section>

            {!!s.toast && <div role="status" className="toast" style={css('align-self: flex-start; padding: 10px 16px; border-radius: 12px; background: #18181B; color: #FFFFFF; font-size: 14px')}>{s.toast}</div>}

            <div className="cv-note" style={css('color: #1F5FAE; font-size: 13px; line-height: 1.4; border-top: 1px dashed #A9C5EC; padding-top: 8px')}>① Two main tiles always: Share feedback and Report a concern. ② Open surveys get a highlighted band on top, one row each. ③ New replies show only as the badge on My voice in the menu, never details. ④ First visit swaps the greeting for a welcome; no open surveys and nothing to reply to yet. ⑤ The small prototype state bar at the bottom is for the demo only.</div>
            <div role="group" aria-label="Demo states" style={css('margin-top: 8px; display: flex; flex-wrap: wrap; gap: 6px 16px; align-items: center; padding: 6px 10px; border: 1px dashed #A9C5EC; border-radius: 10px; background: #F8FBFF; color: #1F5FAE; font-size: 11px')}>
              <span style={css('font-weight: 700; letter-spacing: 0.06em')}>PROTOTYPE STATE</span>
              {segGroup('Visit', vOpts)}
              {segGroup('Surveys', sOpts)}
              {segGroup('My voice', uOpts)}
            </div>
          </div>
        </main>
      </div>
    );
  }
}
