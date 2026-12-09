import React from 'react';
import { css } from '../lib/css.js';
import Ico, { NavToggleIcon } from '../lib/Ico.jsx';
import Home from './Home.jsx';
import Share from './Share.jsx';
import MyVoice from './MyVoice.jsx';
import Surveys from './Surveys.jsx';
import './employee.css';

// IT2-E-Proto: the employee prototype shell (side menu + screens).
const IC = { home: 'M4 11l8-7 8 7v9H4z', messages: 'M4 5h12v8H8l-4 3zM20 9v9l-3-2h-6', clip: 'M8 4h8v3H8zM6 6h2M16 6h2v14H6V6M9 11h6M9 15h4' };

export default class EmployeeApp extends React.Component {
  constructor(props) {
    super(props);
    this.state = { view: 'home', sv: 'list', hb: [1, 1], extra: [], navCol: false, toast: '' };
    this.onHomeState = (o) => { const h = this.state.hb; if (h[0] !== o.U || h[1] !== o.S) this.setState({ hb: [o.U, o.S] }); };
    this.onGo = (t) => {
      if (t.indexOf('survey:') === 0) this.setState({ view: 'surveys', sv: t.slice(7) });
      else this.setState({ view: t, sv: 'list' });
    };
    this.onSent = (o) => {
      const item = { id: 'n' + Date.now(), t: o.t || 'q', d: '7 Dec', title: o.msg || 'New feedback', st: 'sent' };
      this.setState({ extra: [item].concat(this.state.extra) });
    };
  }
  componentWillUnmount() { clearTimeout(this._t); }
  say(m) { this.setState({ toast: m }); clearTimeout(this._t); this._t = setTimeout(() => { this.setState({ toast: '' }); }, 2400); }
  render() {
    const s = this.state, wide = !s.navCol;
    const navBtn = (on) => 'position: relative; display: flex; align-items: center; gap: 12px; width: 100%; min-height: 44px; padding: 0 ' + (wide ? '12px' : '0') + '; justify-content: ' + (wide ? 'flex-start' : 'center') + '; border: 0; border-radius: 12px; font-size: 15px; cursor: pointer; color: #18181B; box-sizing: border-box; font-weight: ' + (on ? '700; background: #E4E4E7' : '600; background: transparent');
    const inVoice = s.view === 'voice' || s.view === 'share';
    const nav = [
      { label: 'Home', icon: IC.home, v: 'home', on: s.view === 'home', badge: 0 },
      { label: 'My voice', icon: IC.messages, v: 'voice', on: inVoice, badge: s.hb[0] },
      { label: 'Surveys', icon: IC.clip, v: 'surveys', on: s.view === 'surveys', badge: s.hb[1] }
    ].map((n) => { const bd = n.badge || 0; return { label: n.label, aria: n.label + (bd ? ', ' + bd + ' new' : ''), icon: n.icon, go: () => this.onGo(n.v), current: n.on ? 'page' : 'false', style: navBtn(n.on), badge: String(bd), wideBadge: wide && bd > 0, dotBadge: !wide && bd > 0 }; });
    const navToggleLabel = wide ? 'Collapse menu' : 'Expand menu';
    const navStyle = 'flex: 0 0 ' + (wide ? '216px' : '68px') + '; width: ' + (wide ? '216px' : '68px') + '; box-sizing: border-box; height: 100%; background: #FFFFFF; border-right: 1.5px solid #D4D4D8; padding: 20px 10px; display: flex; flex-direction: column; gap: 4px; transition: flex-basis .2s, width .2s';
    const navHeadStyle = 'display: flex; align-items: center; justify-content: ' + (wide ? 'space-between' : 'center') + '; gap: 6px; padding: 2px 0 10px';
    const outStyle = 'display: flex; align-items: center; gap: 12px; width: 100%; min-height: 44px; padding: 0 ' + (wide ? '12px' : '0') + '; justify-content: ' + (wide ? 'flex-start' : 'center') + '; border: 0; border-radius: 12px; background: transparent; font-size: 15px; font-weight: 600; color: #3F3F46; cursor: pointer';
    const full = css('position: absolute; inset: 0');
    return (
      <div className="it2p" style={css('position: relative; height: 100vh; min-height: 720px; overflow: hidden; background: #F4F4F5; font-family: Inter, system-ui, sans-serif; color: #18181B; display: flex; align-items: stretch')}>

        <nav aria-label="Employee navigation" style={css(navStyle)}>
          <div style={css(navHeadStyle)}>
            {wide && <span style={css('font-weight: 700; font-size: 18px; padding-left: 8px; white-space: nowrap')}>Crew Voice</span>}
            <button type="button" onClick={() => this.setState({ navCol: !this.state.navCol })} aria-label={navToggleLabel} title={navToggleLabel} aria-expanded={wide ? 'true' : 'false'} style={css('width: 36px; height: 36px; flex: none; border-radius: 10px; border: 1.5px solid #D4D4D8; background: #FFFFFF; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; color: #18181B; padding: 0')}><NavToggleIcon /></button>
          </div>
          {nav.map((n) => (
            <button key={n.label} type="button" onClick={n.go} title={n.label} aria-label={n.aria} aria-current={n.current} style={css(n.style)}>
              <Ico d={n.icon} style={{ flex: 'none' }} />
              {wide && <span style={css('flex: 1; text-align: left; white-space: nowrap')}>{n.label}</span>}
              {n.wideBadge && <span style={css('min-width: 22px; height: 22px; padding: 0 7px; box-sizing: border-box; border-radius: 999px; background: #18181B; color: #FFFFFF; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center')}>{n.badge}</span>}
              {n.dotBadge && <span aria-hidden="true" style={css('position: absolute; top: 4px; right: 6px; min-width: 18px; height: 18px; padding: 0 5px; box-sizing: border-box; border-radius: 999px; background: #18181B; color: #FFFFFF; font-size: 11px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; border: 2px solid #FFFFFF')}>{n.badge}</span>}
            </button>
          ))}
          <div style={css('margin-top: auto; border-top: 1px solid #E4E4E7; padding-top: 8px')}>
            <button type="button" onClick={() => this.say('Signed out (demo).')} title="Sign out" aria-label="Sign out" style={css(outStyle)}>
              <Ico d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" style={{ flex: 'none' }} />
              {wide && <span style={css('white-space: nowrap')}>Sign out</span>}
            </button>
          </div>
        </nav>

        <div style={css('flex: 1 1 0; min-width: 0; align-self: stretch; min-height: 0; position: relative')}>
          <div style={css(s.view === 'home' ? 'position: absolute; inset: 0' : 'display: none')}><Home bare onState={this.onHomeState} onGo={this.onGo} /></div>
          {s.view === 'share' && <div style={full}><Share bare onGo={this.onGo} onSent={this.onSent} /></div>}
          {s.view === 'voice' && <div style={full}><MyVoice bare extra={s.extra} onGo={this.onGo} /></div>}
          {s.view === 'surveys' && s.sv === 'list' && <div key="sv-list" style={full}><Surveys bare /></div>}
          {s.view === 'surveys' && s.sv === 'party' && <div key="sv-party" style={full}><Surveys bare start="intro" survey="party" /></div>}
          {s.view === 'surveys' && s.sv === 'workload' && <div key="sv-workload" style={full}><Surveys bare start="intro" survey="workload" /></div>}
        </div>

        {!!s.toast && <div role="status" style={css('position: absolute; left: 50%; bottom: 72px; transform: translateX(-50%); z-index: 30; padding: 10px 16px; border-radius: 12px; background: #18181B; color: #FFFFFF; font-size: 14px')}>{s.toast}</div>}
      </div>
    );
  }
}
