/* eslint-disable no-var */
import React from 'react';
import { css, sx } from '../lib/css.js';
import Ico, { Lock } from '../lib/Ico.jsx';
import { TODAY, iso, fmt, addDays, IC, MIN, KIND, WORK_TEXTS, seed, blankBuilder, PRESETS, NOTES } from './surveysData.js';

// IT2-HR-Surveys: survey lists, builder, survey pages, results and Reports and Trends.
const LIST = function (tab) { return { view: 'list', tab: tab, sel: null, ri: 0, mode: 'results' }; };

const PLUS = 'M12 5v14M5 12h14';
const DOWNLOAD = 'M12 4v11M7 10l5 5 5-5M4 19h16';
const BACK = 'M15 6l-6 6 6 6';
const HELP = 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01';
const SEC_BTN = 'min-height: 40px; padding: 0 14px; border-radius: 999px; border: 2px solid #D4D4D8; background: #FFFFFF; color: #18181B; font-size: 14px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px';
const PRI_BTN_SM = 'min-height: 40px; padding: 0 16px; border-radius: 999px; border: 0; background: #18181B; color: #FFFFFF; font-size: 14px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px';
const PRI_BTN = 'min-height: 44px; padding: 0 20px; border-radius: 999px; border: 0; background: #18181B; color: #FFFFFF; font-size: 15px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 8px';
const CARD = 'background: #FFFFFF; border: 2px solid #D4D4D8; border-radius: 18px; padding: 20px; display: flex; flex-direction: column; gap: 12px';
const DATE_INPUT = 'min-height: 44px; padding: 0 12px; border: 1.5px solid #A1A1AA; border-radius: 10px; font-size: 15px; font-weight: 400; background: #FFFFFF; box-sizing: border-box';

function Copy() {
  return <Ico size={17} sw={2} style={{ flex: 'none' }}><rect x="9" y="9" width="12" height="12" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h10"></path></Ico>;
}

export default class HRSurveys extends React.Component {
  constructor(props) {
    super(props);
    var pk = props.start || 'list', p = PRESETS[pk] || PRESETS.list;
    this.startTab = p.tab;
    this.state = { role: 'admin', data: seed(), view: p.view, tab: p.tab || 'active', filter: 'all', sel: null, ri: 0, mode: 'results', stack: [],
      b: blankBuilder(), pv: 0, pvAns: {}, box: null, ed: null, exportMenu: false, pg: 0, postMsg: {}, doneNew: false, toast: '', rpMenu: false, rpSv: false, rsel: null, empty: false };
  }
  componentDidUpdate(prev) {
    // Clicking Surveys (or Reports and Trends) in the side menu again goes back to the start list.
    if (prev.reset !== this.props.reset) this.go({ view: 'list', tab: this.startTab, sel: null, stack: [] });
  }
  componentWillUnmount() { clearTimeout(this._t); }
  builderFrom(x, mode) {
    var rec = x.kind === 'rec' && !!x.rounds, r0 = rec ? x.rounds[0] : x;
    var never = rec ? x.rounds.every(function (r) { return r.status === 'scheduled'; }) : x.status !== 'open' && x.status !== 'closed';
    return { mode: mode, title: x.title, desc: x.desc || '', type: x.kind, scale: x.scale || 5, start: (r0 && r0.start) || addDays(iso(TODAY), 4), end: (r0 && r0.end) || addDays(iso(TODAY), 15), noEnd: r0 ? !r0.end && !!r0.start : false,
      draftId: mode === 'draft' ? x.id : null, editId: mode === 'edit' ? x.id : null, qsLocked: mode === 'edit' && !never,
      qs: (x.qs || []).map(function (q) { return { text: q.text, type: q.type, opts: (q.opts || []).slice() }; }) };
  }
  say(msg) { this.setState({ toast: msg }); clearTimeout(this._t); this._t = setTimeout(() => { this.setState({ toast: '' }); }, 2600); }
  go(patch) { this.setState(Object.assign({ box: null, ed: null, exportMenu: false, pg: 0 }, patch)); }
  push(patch) { var s = this.state; this.go(Object.assign({ stack: s.stack.concat([{ view: s.view, tab: s.tab, sel: s.sel, ri: s.ri, mode: s.mode }]), pv: 0, pvAns: {} }, patch)); }
  back() { var st = this.state.stack.slice(), prev = st.pop() || { view: 'list', tab: 'active' }; this.go(Object.assign({}, prev, { stack: st, pv: 0, pvAns: {} })); }
  upd(id, fn) { this.setState({ data: this.state.data.map(function (x) { return x.id === id ? fn(JSON.parse(JSON.stringify(x))) : x; }) }); }

  vals() {
    var self = this, s = this.state, data = s.empty ? [] : s.data, today = iso(TODAY);
    var survey = data.filter(function (x) { return x.id === s.sel; })[0];
    var roleNow = self.props.role || s.role;
    var pill = function (on) { return 'min-height: 40px; padding: 0 16px; border-radius: 999px; font-size: 14px; cursor: pointer; ' + (on ? 'background: #18181B; color: #FFFFFF; border: 2px solid #18181B; font-weight: 700' : 'background: #FFFFFF; color: #18181B; border: 2px solid #D4D4D8; font-weight: 600'); };
    var chip = function (on) { return 'min-height: 34px; padding: 0 14px; border-radius: 999px; font-size: 13px; cursor: pointer; ' + (on ? 'background: #18181B; color: #FFFFFF; border: 1.5px solid #18181B; font-weight: 700' : 'background: #FFFFFF; color: #18181B; border: 1.5px solid #D4D4D8; font-weight: 600'); };
    var utab = function (on) { return 'padding: 6px 2px 12px; margin-bottom: -1px; background: none; border: 0; border-bottom: 2px solid ' + (on ? '#18181B' : 'transparent') + '; font-size: 15px; cursor: pointer; ' + (on ? 'color: #18181B; font-weight: 700' : 'color: #71717A; font-weight: 600'); };
    var tagDark = 'flex: none; font-size: 12px; font-weight: 700; padding: 4px 11px; border-radius: 999px; background: #18181B; color: #FFFFFF; white-space: nowrap';
    var tagLight = 'flex: none; font-size: 12px; font-weight: 600; padding: 3px 10px; border-radius: 999px; border: 1.5px solid #D4D4D8; background: #FFFFFF; color: #3F3F46; white-space: nowrap';
    var tagSched = 'flex: none; font-size: 12px; font-weight: 700; padding: 3px 10px; border-radius: 999px; border: 1.5px dashed #52525B; background: #F4F4F5; color: #18181B; white-space: nowrap';
    var rowStyle = function (i, inert) { return 'display: flex; align-items: center; gap: 14px; width: 100%; padding: 16px 20px; border: 0; ' + (i ? 'border-top: 1px solid #E4E4E7; ' : '') + 'background: #FFFFFF; color: #18181B; text-align: left; cursor: ' + (inert ? 'default' : 'pointer') + '; font: inherit; box-sizing: border-box'; };
    var pct = function (r, n) { return n ? Math.round(r * 100 / n) : 0; };
    var curRound = function (x) { return x.rounds.filter(function (r) { return r.status === 'open'; })[0]; };
    var schRound = function (x) { return x.rounds.filter(function (r) { return r.status === 'scheduled'; })[0]; };
    var closedRounds = function (x) { return x.rounds.filter(function (r) { return r.status === 'closed'; }).slice().reverse(); };
    var rNum = function (x, r) { return x.rounds.indexOf(r) + 1; };
    var slug = function (t) { return 'https://crewvoice.ascentic.se/s/' + (t || 'survey').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
    var msgKey = function (k, def) { var pm = s.postMsg || {}; return pm[k] != null ? pm[k] : def; };
    var setMsg = function (k) { return function (e) { var o = Object.assign({}, self.state.postMsg); o[k] = e.target.value; self.setState({ postMsg: o }); }; };
    var v = {
      hasToast: !!s.toast, toast: s.toast,
      isList: s.view === 'list', isBuilder: ['setup', 'questions', 'preview', 'review'].indexOf(s.view) >= 0, isDone: s.view === 'done' && !!survey, isPage: s.view === 'page' && !!survey, isRes: s.view === 'results' && !!survey,
      goBack: function () { self.back(); },
      newSurvey: function () { self.push({ view: 'setup', b: blankBuilder() }); },
      copyPost: function () { self.say('Message and link copied. Paste it in the Teams channel.'); }, postLink: '' };

    // ---------- list ----------
    var isActive = function (x) { return (x.kind === 'one' && (x.status === 'open' || x.status === 'scheduled')) || x.kind === 'rec'; };
    var act = data.filter(isActive), closed = data.filter(function (x) { return x.kind === 'one' && x.status === 'closed'; }), drafts = data.filter(function (x) { return x.status === 'draft'; });
    var counts = { active: act.length, closed: closed.length, drafts: drafts.length };
    var isAdmin = roleNow !== 'head';
    v.tabs = [['active', 'Active'], ['closed', 'Closed'], ['drafts', 'Drafts']].map(function (t) { var on = s.tab === t[0]; return { key: t[0], label: t[1] + ' · ' + counts[t[0]], selected: on ? 'true' : 'false', style: utab(on), pick: function () { self.go({ tab: t[0] }); } }; });
    v.isActiveTab = s.tab === 'active';
    v.showRoleBar = !self.props.role; v.isReportsTab = isAdmin && s.tab === 'reports'; v.notReportsTab = !v.isReportsTab; v.listTitle = v.isReportsTab ? 'Reports and Trends' : 'Surveys';
    v.rpMenu = !!s.rpMenu; v.rpMenuExp = s.rpMenu ? 'true' : 'false';
    v.rpToggleMenu = function () { self.setState({ rpMenu: !self.state.rpMenu, rpSv: false }); };
    var recs = data.filter(function (x) { return x.kind === 'rec' && x.rounds.some(function (r) { return r.status === 'closed'; }); });
    var rsv = recs.filter(function (x) { return x.id === s.rsel; })[0] || recs[0];
    v.rpChips = recs.map(function (x) { var on = rsv && x.id === rsv.id; return { key: x.id, label: x.title, tick: on ? '✓' : '', pressed: on ? 'true' : 'false', style: 'display: flex; align-items: center; gap: 12px; width: 100%; min-height: 40px; padding: 0 12px; border: 0; border-radius: 10px; font-size: 14px; cursor: pointer; color: #18181B; box-sizing: border-box; font-weight: ' + (on ? '700; background: #E4E4E7' : '500; background: transparent'), pick: function () { self.setState({ rsel: x.id, rpMenu: false, rpSv: false }); } }; });
    v.rpSelLabel = rsv ? rsv.title : 'No recurring surveys'; v.rpSvMenu = !!s.rpSv; v.rpSvExp = s.rpSv ? 'true' : 'false';
    v.rpToggleSv = function () { self.setState({ rpSv: !self.state.rpSv, rpMenu: false }); };
    v.rpDl = []; v.rpEmpty = !rsv; v.rpHas = !!rsv;
    v.rpKpis = []; v.rpCharts = []; v.rpRows = []; v.rpCol1 = ''; v.rpCol2 = ''; v.rpNote = '';
    if (rsv) {
      var cr = rsv.rounds.filter(function (r) { return r.status === 'closed'; }), nn = cr.length;
      var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      var dfm = function (str) { var q = str.split('-'); return +q[2] + ' ' + MON[+q[1] - 1] + ' ' + q[0]; };
      var qR = null, qY = null;
      rsv.qs.forEach(function (q) { if (q.type === 'rating' && !qR) { qR = q; } if (q.type === 'yesno' && !qY) { qY = q; } });
      var avgOf = function (r) { if (!qR || r.resp < MIN) return null; var c = r.c[0], tot = c.reduce(function (a2, x2) { return a2 + x2; }, 0); return tot ? c.reduce(function (a2, x2, i) { return a2 + x2 * (i + 1); }, 0) / tot : null; };
      var yesOf = function (r) { if (!qY || r.resp < MIN) return null; var c = r.c[1], tot = c[0] + c[1]; return tot ? c[0] * 100 / tot : null; };
      var rateOf = function (r) { return pct(r.resp, rsv.invited); };
      var series = [
        { title: 'Response rate', vals: cr.map(rateOf), mn: 0, mx: 100, f: function (x) { return x + '%'; }, unit: ' of ' + rsv.invited + ' invited' }
      ];
      if (qR) series.push({ title: qR.text, vals: cr.map(avgOf), mn: 1, mx: rsv.scale, f: function (x) { return x.toFixed(1); }, unit: ' of ' + rsv.scale });
      if (qY) series.push({ title: qY.text, vals: cr.map(yesOf), mn: 0, mx: 100, f: function (x) { return Math.round(x) + '%'; }, unit: ' said yes' });
      var rngOf = function (r) { var a = r.start.split('-'), e = r.end ? r.end.split('-') : null; if (!e) return dfm(r.start); if (a[0] !== e[0]) return dfm(r.start) + ' – ' + dfm(r.end); if (a[1] === e[1]) return +a[2] + '–' + (+e[2]) + ' ' + MON[+e[1] - 1] + ' ' + e[0]; return +a[2] + ' ' + MON[+a[1] - 1] + ' – ' + (+e[2]) + ' ' + MON[+e[1] - 1] + ' ' + e[0]; };
      var Xp = function (i) { return nn === 1 ? 300 : 40 + i * (520 / (nn - 1)); };
      v.rpCharts = series.map(function (sr) {
        var Yp = function (val) { return 140 - (val - sr.mn) / (sr.mx - sr.mn) * 130; };
        var d = ''; sr.vals.forEach(function (val, i) { if (val === null) return; d += (d ? ' L ' : 'M ') + Xp(i) + ' ' + Yp(val); });
        var ff = function (val) { return val === null ? 'Hidden' : sr.f(val); };
        return { title: sr.title, latest: 'Latest: ' + ff(sr.vals[nn - 1]) + (sr.vals[nn - 1] === null ? '' : sr.unit), aria: sr.title + ': ' + sr.vals.map(function (x, i) { return ff(x) + ' (' + rngOf(cr[i]) + ')'; }).join(', '), d: d,
          pts: sr.vals.map(function (val, i) { var left = Xp(i) / 6, top = val === null ? 140 : Yp(val) * 150 / 180;
            return { v: ff(val), label: 'Round ' + (rsv.rounds.indexOf(cr[i]) + 1),
              dot: 'position: absolute; width: 12px; height: 12px; border-radius: 999px; background: #18181B; left: calc(' + left + '% - 6px); top: ' + (top - 6) + 'px; ' + (val === null ? 'display: none' : ''),
              val: 'position: absolute; transform: translateX(-50%); left: ' + left + '%; top: ' + (top - 28) + 'px; font-size: 12px; font-weight: 700',
              range: rngOf(cr[i]),
              lab: 'position: absolute; transform: translateX(-50%); left: ' + left + '%; top: 156px; font-size: 12px; font-weight: 600; color: #3F3F46; white-space: nowrap',
              lab2: 'position: absolute; transform: translateX(-50%); left: ' + left + '%; top: 174px; font-size: 11px; color: #52525B; white-space: nowrap' }; }) };
      });
      var lastR = cr[nn - 1], prevR = nn > 1 ? cr[nn - 2] : null;
      var dl = function (a2, b2, digits, unit) { if (a2 === null || b2 === null || a2 === undefined || b2 === undefined) return nn > 1 ? 'No comparison yet' : 'First closed round'; var dd = a2 - b2; if (Math.abs(dd) < 0.05) return 'No change vs round ' + (rsv.rounds.indexOf(prevR) + 1); return (dd > 0 ? '▲ ' : '▼ ') + Math.abs(dd).toFixed(digits) + unit + ' vs round ' + (rsv.rounds.indexOf(prevR) + 1); };
      v.rpKpis = [
        { label: 'Latest response rate', value: rateOf(lastR) + '%', delta: prevR ? dl(rateOf(lastR), rateOf(prevR), 0, ' pts') : 'First closed round' },
        { label: qR ? 'Average score (latest round)' : 'Average score', value: avgOf(lastR) === null ? 'Hidden' : avgOf(lastR).toFixed(1) + ' / ' + rsv.scale, delta: prevR ? dl(avgOf(lastR), avgOf(prevR), 1, '') : 'First closed round' },
        { label: 'Closed rounds', value: String(nn), delta: 'Last closed ' + dfm(lastR.end) }
      ];
      v.rpCol1 = qR ? 'Average score' : ''; v.rpCol2 = qY ? 'Said yes' : '';
      v.rpRows = cr.slice().reverse().map(function (r) { var av = avgOf(r), ye = yesOf(r); return { round: 'Round ' + (rsv.rounds.indexOf(r) + 1), dates: dfm(r.start) + ' to ' + dfm(r.end), answered: r.resp + ' of ' + rsv.invited, rate: rateOf(r) + '%', c1: av === null ? 'Hidden' : av.toFixed(1) + ' / ' + rsv.scale, c2: ye === null ? 'Hidden' : Math.round(ye) + '%' }; });
      v.rpNote = 'Rounds with fewer than ' + MIN + ' answers show as Hidden, so no one can be identified. Only closed rounds are included.';
      v.rpDl = [
        { label: 'PDF summary', sub: rsv.title + ' · charts and round table', pick: function () { self.setState({ rpMenu: false }); self.say('Downloaded ' + rsv.title + ' trends report (PDF, prototype).'); } },
        { label: 'Excel workbook (.xlsx)', sub: rsv.title + ' · every round and question', pick: function () { self.setState({ rpMenu: false }); self.say('Downloaded ' + rsv.title + ' trends (Excel, prototype).'); } },
        { label: 'CSV data', sub: rsv.title + ' · raw round figures', pick: function () { self.setState({ rpMenu: false }); self.say('Downloaded ' + rsv.title + ' trends (CSV, prototype).'); } },
        { label: 'All recurring surveys (.xlsx)', sub: recs.length + ' surveys, one sheet each', pick: function () { self.setState({ rpMenu: false }); self.say('Downloaded trends for all ' + recs.length + ' recurring surveys (Excel, prototype).'); } }
      ];
    }
    var dseg = function (on) { return 'min-height: 24px; padding: 0 9px; border-radius: 999px; font-size: 11px; cursor: pointer; ' + (on ? 'background: #1F5FAE; color: #FFFFFF; border: 1px solid #1F5FAE; font-weight: 700' : 'background: #FFFFFF; color: #1F5FAE; border: 1px solid #A9C5EC; font-weight: 500'); };
    v.dataOpts = [[false, 'With surveys'], [true, 'None']].map(function (o) { var on = !!s.empty === o[0]; return { label: o[1], pressed: on ? 'true' : 'false', style: dseg(on), pick: function () { self.setState({ empty: o[0], rpMenu: false, rpSv: false }); } }; });
    v.roleOpts = [['admin', 'HR Admin'], ['head', 'HR']].map(function (o) { var on = (roleNow || 'admin') === o[0]; return { label: o[1], pressed: on ? 'true' : 'false', style: dseg(on), pick: function () { var p = { role: o[0] }; if (o[0] === 'head' && self.state.tab === 'reports') p.tab = 'active'; self.setState(p); } }; });
    v.chips = [['all', 'All'], ['one', 'One-time'], ['rec', 'Recurring']].map(function (c) { var on = s.filter === c[0]; return { key: c[0], label: c[1], pressed: on ? 'true' : 'false', style: chip(on), pick: function () { self.setState({ filter: c[0] }); } }; });
    var base = function (o) { return Object.assign({ hasMeter: false, bar: '', meter: '', hasPill: false, pill: '', pillStyle: '', hasRight: false, right: '' }, o); };
    var meterOf = function (resp, n) { return { hasMeter: true, bar: 'display: block; height: 100%; background: #18181B; width: ' + pct(resp, n) + '%', meter: resp + ' of ' + n + ' answered' }; };
    var rows = [];
    if (s.tab === 'active') {
      var rank = function (x) { return x.kind === 'one' ? (x.status === 'open' ? 0 : 1) : (curRound(x) ? 0 : schRound(x) ? 1 : 2); };
      act.filter(function (x) { return s.filter === 'all' || x.kind === s.filter; }).map(function (x, i) { return { x: x, i: i }; }).sort(function (a2, b2) { return rank(a2.x) - rank(b2.x) || a2.i - b2.i; }).forEach(function (it) {
        var x = it.x, row;
        if (x.kind === 'one' && x.status === 'scheduled') row = base({ icon: IC.cal, sub: 'One-time · opens ' + fmt(x.start) + ' · ' + (x.end ? 'closes ' + fmt(x.end) : 'no closing date') + ' · employees can’t see it yet', hasPill: true, pill: 'Scheduled', pillStyle: tagSched });
        else if (x.kind === 'one') row = base(Object.assign({ icon: IC.clip, sub: 'One-time · opened ' + fmt(x.start) + ' · ' + (x.end ? 'closes ' + fmt(x.end) : 'no closing date') }, meterOf(x.resp, x.invited)));
        else {
          var c = curRound(x), sc = schRound(x), n = x.rounds.length;
          row = base({ icon: IC.refresh, sub: 'Recurring · ' + n + (n === 1 ? ' round' : ' rounds') + ' · ' + (c ? 'Round ' + rNum(x, c) + ' open, ' + (c.end ? 'closes ' + fmt(c.end) : 'no closing date') : sc ? 'Round ' + rNum(x, sc) + ' opens ' + fmt(sc.start) : 'No round open') });
          if (c) Object.assign(row, meterOf(c.resp, x.invited)); else if (sc) Object.assign(row, { hasPill: true, pill: 'Scheduled', pillStyle: tagSched }); else Object.assign(row, { hasPill: true, pill: 'Waiting for next round', pillStyle: tagLight });
        }
        row.key = x.id; row.title = x.title; row.open = function () { self.push({ view: 'page', sel: x.id }); }; rows.push(row);
      });
    } else if (s.tab === 'closed') {
      closed.slice().sort(function (a2, b2) { return a2.end < b2.end ? 1 : -1; }).forEach(function (x) {
        rows.push(base({ key: x.id, icon: IC.chart, title: x.title, sub: 'One-time · closed ' + fmt(x.end) + ' · ' + (x.how || 'Closed on its end date'), hasRight: true, right: x.resp + ' answered', open: function () { self.push({ view: 'results', sel: x.id, mode: 'results', ri: 0 }); } }));
      });
    } else {
      drafts.forEach(function (x) {
        rows.push(base({ key: x.id, icon: IC.pencil, title: x.title, sub: 'Draft · ' + (x.qs || []).length + ' questions · last edited ' + (x.edited || 'today'), hasRight: true, right: 'Continue',
          open: function () { self.push({ view: 'setup', b: self.builderFrom(x, 'draft') }); } }));
      });
    }
    rows.forEach(function (r, i) { r.style = rowStyle(i); });
    v.rows = rows; v.noRows = rows.length === 0;
    var ET = { active: ['No active surveys', 'Surveys that are open, scheduled or recurring show up here.', true], closed: ['No closed surveys yet', 'Finished one-time surveys show up here. A recurring survey keeps all its rounds on its own page.', false], drafts: ['No drafts', 'Surveys you start but do not publish are saved here.', true] }[s.tab] || ['Nothing here yet', '', false];
    v.emptyTitle = ET[0]; v.emptyText = ET[1]; v.emptyCta = ET[2];
    v.tabNote = { active: 'Order: open first, then scheduled, then recurring surveys waiting for their next round.', closed: 'Finished one-time surveys. A recurring survey keeps all its rounds on its own page, under Active.' }[s.tab] || '';
    v.hasTabNote = !!v.tabNote;

    // ---------- builder (new, draft, edit) ----------
    var b = s.b, setB = function (patch) { self.setState({ b: Object.assign({}, self.state.b, patch) }); };
    var editing = b.mode === 'edit';
    var stepKeys = editing ? ['setup', 'questions', 'preview'] : ['setup', 'questions', 'preview', 'review'];
    var stepNames = { setup: '1 Details', questions: '2 Questions', preview: '3 Preview', review: '4 Publish' };
    var cur = Math.max(0, stepKeys.indexOf(s.view));
    v.stepCount = 'Step ' + (cur + 1) + ' of ' + stepKeys.length;
    v.stepGrid = 'list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(' + stepKeys.length + ', minmax(0, 1fr)); gap: 6px';
    v.steps = stepKeys.map(function (k, i) { var on = i === cur, done = i < cur; return { key: k, label: (done ? '✓ ' : '') + stepNames[k], current: on ? 'step' : 'false', aria: stepNames[k] + (on ? ', current step' : done ? ', done' : ''),
      bar: 'display: block; width: 100%; height: 8px; border-radius: 999px; background: ' + (on || done ? '#18181B' : '#E4E4E7'),
      lbl: 'font-size: 14px; ' + (on ? 'font-weight: 700; color: #18181B' : done ? 'font-weight: 600; color: #18181B' : 'font-weight: 600; color: #71717A'),
      go: function () { if (k !== s.view) self.push({ view: k }); } }; });
    v.isSetup = s.view === 'setup'; v.isQuestions = s.view === 'questions'; v.isPreview = s.view === 'preview'; v.isReview = s.view === 'review' && !editing;
    v.bHeading = editing ? 'Edit survey' : b.mode === 'draft' ? 'Edit draft' : 'New survey';
    v.isEditMode = editing; v.canSaveDraft = !editing; v.showTypeCards = !editing; v.showDates = !editing;
    v.editDatesNote = 'Type and dates are changed on the survey’s page. You can edit until it opens.';
    v.bTitle = b.title; v.setTitle = function (e) { setB({ title: e.target.value }); };
    v.bDesc = b.desc || ''; v.setDesc = function (e) { setB({ desc: e.target.value }); }; v.descCount = String((b.desc || '').length);
    v.bRec = b.type === 'rec';
    var tcard = function (on) { return 'display: flex; flex-direction: column; gap: 4px; text-align: left; padding: 18px; border-radius: 18px; cursor: pointer; background: #FFFFFF; color: #18181B; ' + (on ? 'border: 2px solid #18181B; box-shadow: inset 0 0 0 1px #18181B' : 'border: 2px solid #D4D4D8'); };
    v.typeCards = [['one', 'One-time survey', 'Runs once, for an event or a single question round'], ['rec', 'Recurring survey', 'The same questions, asked again in rounds whenever you choose']].map(function (t) { var on = b.type === t[0]; return { key: t[0], label: t[1], hint: t[2], checked: on ? 'true' : 'false', style: tcard(on), pick: function () { setB({ type: t[0] }); } }; });
    v.datesTitle = b.type === 'rec' ? 'First round' : 'Dates';
    v.bStart = b.start; v.setStart = function (e) { setB({ start: e.target.value }); };
    v.bEnd = b.end; v.setEnd = function (e) { setB({ end: e.target.value }); }; v.bNoEnd = b.noEnd; v.toggleNoEnd = function () { setB({ noEnd: !self.state.b.noEnd }); };
    v.endInputStyle = 'min-height: 44px; padding: 0 12px; border: 1.5px solid #A1A1AA; border-radius: 10px; font-size: 15px; background: #FFFFFF; box-sizing: border-box; ' + (b.noEnd ? 'opacity: 0.45' : '');
    v.whenHint = b.start > today ? 'Opens in the future, so it is published as Scheduled. Employees can’t see it until ' + fmt(b.start) + '.' : 'Opens today, as soon as you publish.';
    v.qsEditable = !b.qsLocked; v.qsLocked = !!b.qsLocked;
    v.lockedQs = b.qs.map(function (q) { return { text: q.text, kind: q.type === 'rating' ? 'Rating 1 to ' + b.scale : KIND[q.type] }; });
    v.lockNote = 'Questions lock once the survey opens' + (b.type === 'rec' ? ' and stay the same in every round.' : '.');
    v.scaleOpts = [5, 10].map(function (n) { var on = b.scale === n; return { key: n, label: '1 to ' + n, checked: on ? 'true' : 'false', style: pill(on), pick: function () { setB({ scale: n }); } }; });
    var preview = []; for (var pn = 1; pn <= b.scale; pn++) preview.push({ n: String(pn) });
    var setQ = function (i, patch) { var qs = self.state.b.qs.map(function (q, j) { return j === i ? Object.assign({}, q, patch) : q; }); setB({ qs: qs }); };
    v.bQs = b.qs.map(function (q, i) {
      var nQ = b.qs.length, swap = function (j) { var arr = self.state.b.qs.slice(), t = arr[i]; arr[i] = arr[j]; arr[j] = t; setB({ qs: arr }); };
      return { n: String(i + 1), text: q.text, type: q.type, kind: q.type === 'rating' ? 'Rating 1 to ' + b.scale : KIND[q.type], isChoice: q.type === 'choice', isRating: q.type === 'rating', hasHint: q.type !== 'rating', removeLabel: 'Delete question ' + (i + 1),
        collapsed: !!q.collapsed, open: !q.collapsed, expanded: q.collapsed ? 'false' : 'true', chev: q.collapsed ? 'rotate(-90deg)' : 'rotate(0deg)',
        toggleLabel: (q.collapsed ? 'Expand question ' : 'Collapse question ') + (i + 1), toggleTitle: q.collapsed ? 'Expand' : 'Collapse',
        toggle: function () { setQ(i, { collapsed: !self.state.b.qs[i].collapsed }); }, summary: q.text || 'Untitled question',
        canUp: i > 0, canDown: i < nQ - 1, upLabel: 'Move question ' + (i + 1) + ' up', downLabel: 'Move question ' + (i + 1) + ' down',
        up: function () { if (i > 0) swap(i - 1); }, down: function () { if (i < nQ - 1) swap(i + 1); },
        preview: q.type === 'rating' ? preview : [],
        hint: q.type === 'choice' ? 'People pick one option.' : q.type === 'yesno' ? 'People answer Yes or No.' : q.type === 'text' ? 'Optional for people to answer.' : '',
        setText: function (e) { setQ(i, { text: e.target.value }); },
        setType: function (e) { var t = e.target.value; setQ(i, { type: t, opts: t === 'choice' && !(self.state.b.qs[i].opts || []).length ? ['Option 1', 'Option 2'] : self.state.b.qs[i].opts }); },
        remove: function () { setB({ qs: self.state.b.qs.filter(function (x, j) { return j !== i; }) }); },
        addOpt: function () { var o = (self.state.b.qs[i].opts || []).concat(['Option ' + ((self.state.b.qs[i].opts || []).length + 1)]); setQ(i, { opts: o }); },
        opts: (q.opts || []).map(function (o, k) { return { text: o, aria: 'Option ' + (k + 1), removeAria: 'Remove option ' + (k + 1),
          set: function (e) { var o2 = self.state.b.qs[i].opts.slice(); o2[k] = e.target.value; setQ(i, { opts: o2 }); },
          remove: function () { setQ(i, { opts: self.state.b.qs[i].opts.filter(function (x, m) { return m !== k; }) }); } }; }) };
    });
    v.addTypes = ['rating', 'choice', 'yesno', 'text'].map(function (t) { return { key: t, label: KIND[t], add: function () { setB({ qs: self.state.b.qs.concat([{ text: '', type: t, opts: t === 'choice' ? ['Option 1', 'Option 2'] : [] }]) }); } }; });
    // preview: same look as the employee answering screen
    var nq = b.qs.length, pi = Math.min(s.pv, Math.max(nq - 1, 0)), pq = b.qs[pi], pa = (s.pvAns || {})[pi];
    var setPa = function (val) { var o = Object.assign({}, self.state.pvAns); o[pi] = val; self.setState({ pvAns: o }); };
    var ansBox = function (on) { return 'background: ' + (on ? '#18181B' : '#FFFFFF') + '; color: ' + (on ? '#FFFFFF' : '#18181B') + '; border: 2px solid ' + (on ? '#18181B' : '#D4D4D8') + '; cursor: pointer; box-sizing: border-box; '; };
    v.pvStep = nq ? (pi + 1) + ' of ' + nq : '0 of 0'; v.pvBar = 'display: block; height: 100%; border-radius: 999px; background: #18181B; width: ' + (nq ? Math.round((pi + 1) * 100 / nq) : 0) + '%';
    v.pvText = pq ? (pq.text || 'Untitled question') : 'Add questions to see a preview.';
    v.pvRating = !!pq && pq.type === 'rating'; v.pvChoice = !!pq && pq.type === 'choice'; v.pvYesNo = !!pq && pq.type === 'yesno'; v.pvOpen = !!pq && pq.type === 'text';
    v.pvNums = preview.map(function (n) { var k = +n.n, on = pa === k; return { n: n.n, checked: on ? 'true' : 'false', pick: function () { setPa(k); }, style: ansBox(on) + 'width: 52px; height: 52px; border-radius: 999px; font-size: 17px; font-weight: 700; padding: 0' }; });
    v.pvOpts = pq && pq.opts ? pq.opts.map(function (o) { var on = pa === o; return { t: o, checked: on ? 'true' : 'false', pick: function () { setPa(o); }, style: 'display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 0 18px; border-radius: 12px; font-size: 16px; font-weight: 600; text-align: left; cursor: pointer; background: #FFFFFF; color: #18181B; border: 2px solid ' + (on ? '#18181B' : '#D4D4D8'), dot: 'width: 18px; height: 18px; flex: none; box-sizing: border-box; border-radius: 999px; border: 2px solid #18181B; background: ' + (on ? '#18181B' : '#FFFFFF') + '; box-shadow: inset 0 0 0 3px #FFFFFF' }; }) : [];
    v.pvYN = ['Yes', 'No'].map(function (o) { var on = pa === o; return { t: o, checked: on ? 'true' : 'false', pick: function () { setPa(o); }, style: ansBox(on) + 'min-width: 130px; min-height: 52px; padding: 0 24px; border-radius: 12px; font-size: 17px; font-weight: 700' }; });
    var nb = function (off, pri) { return 'min-height: 44px; padding: 0 22px; border-radius: 999px; font-weight: 700; cursor: ' + (off ? 'not-allowed' : 'pointer') + '; ' + (pri ? (off ? 'border: 0; background: #E4E4E7; color: #71717A' : 'border: 0; background: #18181B; color: #FFFFFF') : 'border: 2px solid ' + (off ? '#E4E4E7' : '#D4D4D8') + '; background: #FFFFFF; color: ' + (off ? '#A1A1AA' : '#18181B')); };
    v.pvPrevOff = pi === 0 ? 'true' : 'false'; v.pvPrevStyle = nb(pi === 0, false); v.pvPrev = function () { if (pi > 0) self.setState({ pv: pi - 1 }); };
    var pvLast = pi >= nq - 1; v.pvNextOff = pvLast ? 'true' : 'false'; v.pvNextStyle = nb(pvLast, true); v.pvNextLabel = pvLast ? 'Send answers' : 'Next';
    v.pvNext = function () { if (!pvLast) self.setState({ pv: pi + 1 }); };
    // publish step
    var future = b.start > today;
    v.sumTitle = b.title || 'Untitled survey'; v.sumDesc = b.desc || ''; v.sumHasDesc = !!b.desc;
    v.sumType = b.type === 'rec' ? 'Recurring · round 1' : 'One-time';
    v.sumOpens = { label: 'OPENS', value: fmt(future ? b.start : today), sub: future ? 'Scheduled' : 'Today, when you publish' };
    v.sumCloses = { label: 'CLOSES', value: b.noEnd ? 'No closing date' : fmt(b.end), sub: b.noEnd ? 'You close it by hand' : 'Closes automatically' };
    v.sumWho = { label: 'WHO CAN ANSWER', value: 'All employees', sub: 'Anonymous for everyone' };
    v.sumQHead = 'QUESTIONS · ' + nq + (nq ? '' : ' (add at least one)');
    v.sumQs = b.qs.map(function (q, k) { return { n: String(k + 1), text: q.text || 'Untitled question', kind: q.type === 'rating' ? 'Rating 1–' + b.scale : (KIND[q.type] || q.type) }; });
    v.sumEditQs = function () { self.push({ view: 'questions' }); };
    var lastStep = cur === stepKeys.length - 1;
    v.bNextLabel = !lastStep ? 'Next' : editing ? 'Save changes' : future ? 'Publish and schedule' : 'Publish now';
    v.saveDraft = function () {
      var bb = self.state.b, qs = bb.qs.map(function (q) { return { text: q.text, type: q.type, opts: q.opts }; });
      if (bb.draftId) self.upd(bb.draftId, function (x) { return Object.assign(x, { title: bb.title, desc: bb.desc, kind: bb.type, scale: bb.scale, start: bb.start, end: bb.noEnd ? null : bb.end, qs: qs, edited: fmt(today).replace(/^\w+ /, '') }); });
      else self.setState({ data: self.state.data.concat([{ id: 'd' + Date.now(), title: bb.title || 'Untitled survey', desc: bb.desc, kind: bb.type, status: 'draft', scale: bb.scale, start: bb.start, end: bb.noEnd ? null : bb.end, invited: 0, resp: 0, edited: fmt(today).replace(/^\w+ /, ''), qs: qs }]) });
      self.go({ view: 'list', tab: 'drafts', stack: [] }); self.say('Draft saved.');
    };
    v.bNext = function () {
      if (!lastStep) { self.push({ view: stepKeys[cur + 1] }); return; }
      var bb = self.state.b;
      if (editing) {
        self.upd(bb.editId, function (x) { x.title = bb.title || x.title; x.desc = bb.desc; if (!bb.qsLocked) { x.scale = bb.scale; x.qs = bb.qs.map(function (q) { return { text: q.text || 'Untitled question', type: q.type, opts: q.opts, counts: q.type === 'rating' ? new Array(bb.scale).fill(0) : q.type === 'choice' ? (q.opts || []).map(function () { return 0; }) : q.type === 'yesno' ? [0, 0] : null, texts: [] }; }); } return x; });
        var st = self.state.stack.slice(); while (st.length && !(st[st.length - 1].view === 'page' && st[st.length - 1].sel === bb.editId)) st.pop();
        var pgv = st.pop() || { view: 'page', sel: bb.editId, tab: 'active' };
        self.go(Object.assign({}, pgv, { stack: st })); self.say('Changes saved.'); return;
      }
      var id = 'new' + Date.now(), open = !(bb.start > today), start = open ? today : bb.start;
      var qs = bb.qs.map(function (q) { var c = q.type === 'rating' ? new Array(bb.scale).fill(0) : q.type === 'choice' ? (q.opts || []).map(function () { return 0; }) : q.type === 'yesno' ? [0, 0] : null; return { text: q.text || 'Untitled question', type: q.type, opts: q.opts, counts: c, texts: [] }; });
      var item = bb.type === 'rec'
        ? { id: id, title: bb.title || 'Untitled survey', desc: bb.desc || '', kind: 'rec', scale: bb.scale, invited: 66, qs: qs, rounds: [{ start: start, end: bb.noEnd ? null : bb.end, status: open ? 'open' : 'scheduled', resp: 0, c: [new Array(bb.scale).fill(0), [0, 0]] }] }
        : { id: id, title: bb.title || 'Untitled survey', desc: bb.desc || '', kind: 'one', status: open ? 'open' : 'scheduled', scale: bb.scale, start: start, end: bb.noEnd ? null : bb.end, invited: 66, resp: 0, qs: qs };
      self.setState({ data: self.state.data.filter(function (x) { return x.id !== bb.draftId; }).concat([item]) });
      self.go({ view: 'done', sel: id, tab: 'active', filter: 'all', stack: [], doneNew: true });
    };

    // ---------- published: success page ----------
    if (v.isDone) {
      var drec = survey.kind === 'rec', dr = drec ? survey.rounds[0] : survey, fut = dr.status === 'scheduled';
      v.doneTitle = survey.title + (fut ? ' is scheduled' : ' is live');
      v.doneSub = (drec ? 'Recurring · Round 1 · ' : 'One-time · ') + (fut ? 'opens ' + fmt(dr.start) : 'open now') + ' · ' + (dr.end ? 'closes automatically on ' + fmt(dr.end) : 'no closing date') + ' · all employees';
      v.doneShareSub = fut ? 'Post this on ' + fmt(dr.start) + '. The link works once the survey opens.' : 'Post this in the company channel so people know it’s open.';
      v.donePost = msgKey('s_' + survey.id, 'Hi crew! ' + survey.title + (fut ? ' opens on ' + fmt(dr.start) : ' is open') + '. It’s anonymous, nobody sees who answered.');
      v.setDonePost = setMsg('s_' + survey.id); v.postLink = slug(survey.title);
      v.goToSurvey = function () { self.go({ view: 'page', sel: survey.id, stack: [LIST('active')] }); };
      v.backToSurveys = function () { self.go({ view: 'list', tab: 'active', stack: [] }); };
    }

    // ---------- survey page ----------
    v.shareTitle = 'Share in Teams';
    ['openHead', 'opAnswered', 'opBar', 'opResNote', 'opClosing', 'opClosingNote', 'closeLabel', 'schHead', 'schSub', 'cancelLabel', 'noneSub', 'addRoundLabel', 'pgPost', 'edTitle', 'edRound', 'edStart', 'edEnd', 'edStartStyle', 'edEndStyle', 'confTitle', 'confText', 'confYesLabel', 'confNoLabel'].forEach(function (k) { v[k] = ''; });
    v.setPgPost = v.setEdStart = v.setEdEnd = v.toggleEdNoEnd = v.saveEd = v.cancelBox = v.confYes = v.openEd = v.askClose = v.askCancel = v.openNow = v.addRound = v.editSurvey = v.toTrends = function () {};
    v.rounds = []; v.pgQs = []; v.showEd = v.showConf = v.showShare = v.stOpen = v.stSched = v.stNone = v.canEdit = v.hasTrends = v.pgRec = v.edHasRound = v.edNoEnd = v.edStartLocked = false;
    if (v.isPage) {
      var rec = survey.kind === 'rec';
      if (!rec && survey.status === 'closed') { v.isPage = false; v.isRes = true; }
      else {
        var orr = rec ? curRound(survey) : (survey.status === 'open' ? survey : null);
        var srr = rec ? schRound(survey) : (survey.status === 'scheduled' ? survey : null);
        var never = rec ? survey.rounds.every(function (r) { return r.status === 'scheduled'; }) : survey.status === 'scheduled';
        v.pgRec = rec; v.pgTitle = survey.title;
        v.pgSub = rec ? 'Recurring · same questions every round · scale 1 to ' + survey.scale + ' · ' + survey.rounds.length + (survey.rounds.length === 1 ? ' round' : ' rounds') : (srr ? 'One-time · not open yet' : 'One-time · opened ' + fmt(survey.start));
        v.pgHasPill = !rec; v.pgPill = srr ? 'Scheduled' : 'Open'; v.pgPillStyle = srr ? tagSched : tagDark;
        v.canEdit = !orr; v.editSurvey = function () { self.push({ view: 'setup', b: self.builderFrom(survey, 'edit') }); };
        v.hasTrends = rec && closedRounds(survey).length > 0; v.toTrends = function () { self.push({ view: 'results', mode: 'trends', ri: 0 }); };
        v.stOpen = !!orr; v.stSched = !orr && !!srr; v.stNone = rec && !orr && !srr;
        var box = s.box;
        if (orr) {
          var on = rec ? rNum(survey, orr) : 0;
          v.openHead = 'Round ' + on + ' is open';
          v.opAnswered = orr.resp + ' of ' + survey.invited; v.opBar = 'display: block; height: 100%; background: #18181B; width: ' + pct(orr.resp, survey.invited) + '%';
          v.opResNote = 'Results open when it closes' + (orr.resp < MIN ? ', if at least ' + MIN + ' people have answered.' : '.');
          v.opClosing = orr.end ? fmt(orr.end) : 'No closing date'; v.opClosingNote = (rec ? 'Opened ' + fmt(orr.start) + '. ' : '') + (orr.end ? 'Closes automatically on this date.' : 'Stays open until you close it.');
          v.closeLabel = rec ? 'Close round' : 'Close now';
        }
        if (srr) {
          var sn = rec ? rNum(survey, srr) : 0;
          v.schHead = rec ? 'Round ' + sn + ' is scheduled' : 'Opens ' + fmt(srr.start);
          v.schSub = (rec ? 'Opens ' + fmt(srr.start) + ' · ' + (srr.end ? 'closes ' + fmt(srr.end) : 'no closing date') + '. ' : (srr.end ? 'Closes automatically on ' + fmt(srr.end) : 'No closing date') + '. ') + 'Employees can’t see it until it opens.';
          v.cancelLabel = rec ? 'Cancel round' : 'Cancel survey';
        }
        var lastClosed = rec ? closedRounds(survey)[0] : null, nextN = rec ? survey.rounds.length + 1 : 0;
        v.noneSub = lastClosed ? 'Last round closed ' + fmt(lastClosed.end) + '. Ask the same questions again when you’re ready.' : 'Ask the questions when you’re ready.';
        v.addRoundLabel = 'Add round ' + nextN;
        var target = orr || srr;
        // editor box: 'ed' = change dates of the open/scheduled one, 'add' = new round
        var ed = s.ed || (box === 'add' ? { start: addDays(today, 4), end: addDays(today, 15), noEnd: false } : target ? { start: target.start, end: target.end || addDays(target.start, 11), noEnd: !target.end } : null);
        v.showEd = (box === 'ed' && !!target) || (box === 'add' && rec && !orr && !srr);
        v.edTitle = box === 'add' ? 'New round' : orr ? 'Change closing date' : 'Change dates';
        v.edHasRound = rec; v.edRound = 'Round ' + (box === 'add' ? nextN : rec && target ? rNum(survey, target) : '');
        var edLocked = box === 'ed' && !!orr;
        v.edStart = ed ? ed.start : ''; v.edEnd = ed ? ed.end : ''; v.edNoEnd = ed ? ed.noEnd : false; v.edStartLocked = edLocked;
        var inp = 'min-height: 44px; padding: 0 12px; border: 1.5px solid #A1A1AA; border-radius: 10px; font-size: 15px; background: #FFFFFF; box-sizing: border-box; ';
        v.edStartStyle = inp + (edLocked ? 'opacity: 0.45' : ''); v.edEndStyle = inp + (ed && ed.noEnd ? 'opacity: 0.45' : '');
        var setEd = function (p2) { self.setState({ ed: Object.assign({}, ed, p2) }); };
        v.setEdStart = function (e) { setEd({ start: e.target.value }); }; v.setEdEnd = function (e) { setEd({ end: e.target.value }); }; v.toggleEdNoEnd = function () { setEd({ noEnd: !ed.noEnd }); };
        v.openEd = function () { self.setState({ box: self.state.box === 'ed' ? null : 'ed', ed: null }); };
        v.addRound = function () { self.setState({ box: 'add', ed: null }); };
        v.cancelBox = function () { self.setState({ box: null, ed: null }); };
        var applyTo = function (x, fn) { if (x.kind === 'rec') x.rounds = x.rounds.map(function (r) { return r.status === (orr ? 'open' : 'scheduled') ? fn(Object.assign({}, r)) : r; }); else fn(x); return x; };
        v.saveEd = function () {
          var e2 = ed, endV = e2.noEnd ? null : e2.end;
          if (box === 'add') {
            var op = !(e2.start > today);
            self.upd(survey.id, function (x) { x.rounds.push({ start: op ? today : e2.start, end: endV, status: op ? 'open' : 'scheduled', resp: 0, c: [new Array(x.scale).fill(0), [0, 0]] }); return x; });
            self.setState({ box: null, ed: null }); self.say(op ? 'Round ' + nextN + ' is open. Employees can answer now.' : 'Round ' + nextN + ' scheduled. It opens on ' + fmt(e2.start) + '.'); return;
          }
          if (orr) { self.upd(survey.id, function (x) { return applyTo(x, function (r) { r.end = endV; return r; }); }); self.setState({ box: null, ed: null }); self.say(endV ? 'Closes automatically on ' + fmt(endV) + '.' : 'Now open until you close it.'); return; }
          var opensNow = !(e2.start > today);
          self.upd(survey.id, function (x) { return applyTo(x, function (r) { r.start = opensNow ? today : e2.start; r.end = endV; if (opensNow) r.status = 'open'; return r; }); });
          self.setState({ box: null, ed: null }); self.say(opensNow ? 'Opened. Employees can answer now.' : 'Now opens ' + fmt(e2.start) + '.');
        };
        v.openNow = function () { self.upd(survey.id, function (x) { return applyTo(x, function (r) { r.status = 'open'; r.start = today; return r; }); }); self.setState({ box: null, ed: null }); self.say('Opened. Employees can answer now.'); };
        // confirm boxes
        v.askClose = function () { self.setState({ box: 'close', ed: null }); }; v.askCancel = function () { self.setState({ box: 'cancel', ed: null }); };
        v.showConf = (box === 'close' && !!orr) || (box === 'cancel' && !!srr);
        if (box === 'close' && orr) {
          v.confTitle = rec ? 'Close round ' + rNum(survey, orr) + ' now?' : 'Close this survey now?';
          v.confText = rec ? 'Results for this round open right away.' : 'People can’t answer after this. Results open right away.';
          v.confYesLabel = rec ? 'Close round' : 'Close survey'; v.confNoLabel = 'Keep it open';
          v.confYes = function () {
            if (rec) { var n2 = rNum(survey, orr); self.upd(survey.id, function (x) { x.rounds = x.rounds.map(function (r) { return r.status === 'open' ? Object.assign({}, r, { status: 'closed', end: today, how: 'Closed early by HR' }) : r; }); return x; }); self.setState({ box: null }); self.say('Round ' + n2 + ' closed. Results are open.'); return; }
            self.upd(survey.id, function (x) { x.status = 'closed'; x.end = today; x.how = 'Closed early by HR'; return x; });
            self.go({ view: 'list', tab: 'closed', stack: [] }); self.say('Survey closed. Results are open.');
          };
        } else if (box === 'cancel' && srr) {
          v.confTitle = rec ? 'Cancel round ' + rNum(survey, srr) + '?' : 'Cancel this survey?';
          v.confText = rec ? 'Nobody has seen it yet. You can add a round again later.' : 'It moves back to Drafts. Nobody has seen it.';
          v.confYesLabel = rec ? 'Cancel round' : 'Move to Drafts'; v.confNoLabel = rec ? 'Keep it' : 'Keep it scheduled';
          v.confYes = function () {
            if (rec) { self.upd(survey.id, function (x) { x.rounds = x.rounds.filter(function (r) { return r.status !== 'scheduled'; }); return x; }); self.setState({ box: null }); self.say('Scheduled round cancelled.'); return; }
            self.upd(survey.id, function (x) { x.status = 'draft'; x.edited = fmt(today).replace(/^\w+ /, ''); return x; });
            self.go({ view: 'list', tab: 'drafts', stack: [] }); self.say('Moved to Drafts.');
          };
        } else { v.confTitle = ''; v.confText = ''; v.confYesLabel = ''; v.confNoLabel = ''; v.confYes = function () {}; }
        // share (only while open)
        v.showShare = !!orr;
        if (orr) { var pkey = 'p_' + survey.id; v.pgPost = msgKey(pkey, 'Hi crew! ' + survey.title + (rec ? ' (round ' + rNum(survey, orr) + ')' : '') + ' is open. It’s anonymous, nobody sees who answered.'); v.setPgPost = setMsg(pkey); v.postLink = slug(survey.title); }
        // rounds list
        if (rec) {
          var crs = closedRounds(survey);
          v.rounds = survey.rounds.slice().reverse().map(function (r, i) {
            var live = r.status !== 'closed', n = rNum(survey, r);
            var it = { key: n, label: 'Round ' + n, dates: fmt(r.start) + ' – ' + (r.end ? fmt(r.end) : 'no closing date'), inert: live ? 'true' : 'false', cls: live ? '' : 'rw', style: rowStyle(i, live) };
            if (r.status === 'open') { it.sub = r.resp + ' of ' + survey.invited + ' answered so far'; it.pill = 'Open'; it.pillStyle = tagDark; it.open = function () {}; }
            else if (r.status === 'scheduled') { it.sub = 'Not open yet'; it.pill = 'Scheduled'; it.pillStyle = tagSched; it.open = function () {}; }
            else { var k = crs.indexOf(r); it.sub = r.resp + ' answered · ' + pct(r.resp, survey.invited) + '%' + (r.how === 'Closed early by HR' ? ' · closed early by HR' : ''); it.pill = 'Results ›'; it.pillStyle = tagLight; it.open = function () { self.push({ view: 'results', ri: k, mode: 'results' }); }; }
            return it;
          });
        } else v.rounds = [];
        v.pgQs = survey.qs.map(function (q) { return { text: q.text, kind: q.type === 'rating' ? 'Rating 1 to ' + survey.scale : KIND[q.type] }; });
        v.qsNote = never ? 'You can still edit them until it opens.' : 'Locked. To change questions, create a new survey.';
      }
    }

    // ---------- results & trends ----------
    if (v.isRes) {
      var isRec = survey.kind === 'rec';
      var crs2 = isRec ? closedRounds(survey) : [];
      var ri = isRec ? Math.min(s.ri || 0, Math.max(crs2.length - 1, 0)) : 0;
      var round = isRec ? crs2[ri] : null;
      var chrono = crs2.slice().reverse(), ci = round ? chrono.indexOf(round) : 0;
      v.rsTitle = survey.title; v.rsRec = isRec;
      v.rsSub = isRec ? 'Recurring · ' + crs2.length + (crs2.length === 1 ? ' closed round' : ' closed rounds') : 'One-time · closed ' + fmt(survey.end) + ' · ' + (survey.how || 'Closed on its end date');
      var isTr = isRec && s.mode === 'trends';
      v.rsTabs = [['results', 'Round results'], ['trends', 'Trends']].map(function (t) { var on = (t[0] === 'trends') === isTr; return { key: t[0], label: t[1], selected: on ? 'true' : 'false', style: utab(on), pick: function () { self.go({ mode: t[0] }); } }; });
      v.isResView = !isTr; v.isTrView = isTr;
      var rCount = isRec ? (round ? round.resp : 0) : survey.resp, tooFew = isRec && !round ? true : rCount < MIN;
      v.tooFew = tooFew;
      v.tooFewTitle = isRec && !round ? 'No results yet' : 'Not enough answers to show results';
      v.tooFewText = isRec && !round ? 'Results open when the first round closes.' : 'Only ' + rCount + (rCount === 1 ? ' person' : ' people') + ' answered. Results show once at least ' + MIN + ' have answered, so no one can be identified.';
      v.exportMenu = s.exportMenu; v.exportExp = s.exportMenu ? 'true' : 'false';
      v.toggleExport = function () { if (tooFew) { self.say('Nothing to export: results are hidden.'); return; } self.setState({ exportMenu: !self.state.exportMenu }); };
      v.exXlsx = function () { self.setState({ exportMenu: false }); self.say('Results exported to Excel (prototype).'); };
      v.exCsv = function () { self.setState({ exportMenu: false }); self.say('Results exported to CSV (prototype).'); };
      var arrow = function (off) { return 'width: 40px; height: 40px; border-radius: 999px; font-size: 20px; line-height: 1; cursor: ' + (off ? 'not-allowed' : 'pointer') + '; background: #FFFFFF; color: ' + (off ? '#A1A1AA' : '#18181B') + '; border: 2px solid ' + (off ? '#E4E4E7' : '#D4D4D8'); };
      if (isRec && round) {
        v.roundLabel = 'Round ' + rNum(survey, round) + ' · ' + fmt(round.start) + ' – ' + fmt(round.end);
        var olderOff = ri >= crs2.length - 1, newerOff = ri === 0;
        v.olderOff = olderOff ? 'true' : 'false'; v.newerOff = newerOff ? 'true' : 'false'; v.olderStyle = arrow(olderOff); v.newerStyle = arrow(newerOff);
        v.older = function () { if (!olderOff) self.go({ ri: ri + 1 }); }; v.newer = function () { if (!newerOff) self.go({ ri: ri - 1 }); };
      } else { v.roundLabel = 'No closed rounds'; v.olderOff = v.newerOff = 'true'; v.olderStyle = v.newerStyle = arrow(true); v.older = v.newer = function () {}; }
      var firstRating = survey.qs.filter(function (q) { return q.type === 'rating'; })[0];
      var ratingCounts = firstRating ? (isRec ? (round ? round.c[0] : null) : firstRating.counts) : null;
      v.hasSummary = !tooFew;
      v.rateBig = pct(rCount, survey.invited) + '%';
      v.rateSub = rCount + ' of ' + survey.invited + ' answered';
      v.hasAvgCard = !!ratingCounts;
      if (ratingCounts) { var tt = ratingCounts.reduce(function (a2, c2) { return a2 + c2; }, 0), sm = ratingCounts.reduce(function (a2, c2, k2) { return a2 + c2 * (k2 + 1); }, 0); v.avgBig = tt ? (sm / tt).toFixed(1) : '–'; v.avgOf = 'of ' + survey.scale + ' average'; v.avgQ = firstRating.text; }
      else { v.avgBig = ''; v.avgOf = ''; v.avgQ = ''; }
      var PER = 10;
      var bars = function (labels, cnts) { var tot = cnts.reduce(function (a2, c2) { return a2 + c2; }, 0) || 1; return labels.map(function (l, i) { var p = Math.round(cnts[i] * 100 / tot); return { label: l, count: String(cnts[i]), pct: p + '%', fill: 'display: block; height: 100%; width: ' + p + '%; background: #18181B; border-radius: 999px' }; }); };
      v.resQs = tooFew ? [] : survey.qs.map(function (q, qi) {
        var cnts = isRec ? (q.type === 'rating' ? round.c[0] : q.type === 'yesno' ? round.c[1] : null) : q.counts;
        var ob = { title: (qi + 1) + '. ' + q.text, meta: q.type === 'rating' ? 'Rating 1 to ' + survey.scale : KIND[q.type], hasAvg: false, avg: '', avgOf: '', hasBars: false, bars: [], isText: false, texts: [], pageInfo: '', prevOff: 'true', nextOff: 'true', prevStyle: '', nextStyle: '' };
        if (q.type === 'rating' && cnts) {
          var tot = cnts.reduce(function (a2, c2) { return a2 + c2; }, 0), sum = cnts.reduce(function (a2, c2, i) { return a2 + c2 * (i + 1); }, 0);
          ob.hasAvg = tot > 0; ob.avg = tot ? (sum / tot).toFixed(1) : '–'; ob.avgOf = 'out of ' + survey.scale + ' · ' + tot + ' answers';
          ob.hasBars = true; ob.bars = bars(cnts.map(function (c2, i) { return String(i + 1); }), cnts).reverse();
        } else if (q.type === 'choice' && cnts) { ob.hasBars = true; ob.bars = bars(q.opts, cnts); ob.meta = 'Single choice · ' + cnts.reduce(function (a2, c2) { return a2 + c2; }, 0) + ' answers'; }
        else if (q.type === 'yesno' && cnts) { ob.hasBars = true; ob.bars = bars(['Yes', 'No'], cnts); }
        else if (q.type === 'text') {
          var all = isRec ? (survey.id === 'workload' ? WORK_TEXTS[ci] || [] : (survey.id === 'wellbeing' ? ['Things are good.', 'More flexibility would help.'] : [])) : (q.texts || []);
          var lastPg = Math.max(Math.ceil(all.length / PER), 1), pg = Math.min(s.pg, lastPg - 1);
          ob.isText = true; ob.texts = all.slice(pg * PER, pg * PER + PER);
          ob.meta = all.length + ' written answers'; ob.pageInfo = all.length ? 'Showing ' + (pg * PER + 1) + '–' + Math.min(pg * PER + PER, all.length) + ' of ' + all.length : 'No written answers';
          ob.prevOff = pg === 0 ? 'true' : 'false'; ob.nextOff = pg >= lastPg - 1 ? 'true' : 'false';
          var pb = function (off) { return 'min-height: 38px; padding: 0 14px; border-radius: 10px; font-size: 14px; font-weight: 700; cursor: ' + (off ? 'not-allowed' : 'pointer') + '; background: #FFFFFF; color: ' + (off ? '#A1A1AA' : '#18181B') + '; border: 2px solid ' + (off ? '#E4E4E7' : '#D4D4D8'); };
          ob.prevStyle = pb(pg === 0); ob.nextStyle = pb(pg >= lastPg - 1);
        }
        return ob;
      });
      v.prevPage = function () { if (self.state.pg > 0) self.setState({ pg: self.state.pg - 1 }); };
      v.nextPage = function () { self.setState({ pg: self.state.pg + 1 }); };
      v.trends = []; v.trSkipped = false; v.trSkippedText = '';
      if (isRec && chrono.length) {
        var tn = chrono.length;
        var X = function (i) { return tn === 1 ? 300 : 40 + i * (520 / (tn - 1)); };
        v.trends = survey.qs.filter(function (q) { return q.type === 'rating' || q.type === 'yesno'; }).map(function (q) {
          var vals = chrono.map(function (rr) { if (rr.resp < MIN) return null; var c = q.type === 'rating' ? rr.c[0] : rr.c[1]; var tot = c.reduce(function (a2, x2) { return a2 + x2; }, 0); if (!tot) return null; return q.type === 'rating' ? c.reduce(function (a2, x2, i) { return a2 + x2 * (i + 1); }, 0) / tot : c[0] * 100 / tot; });
          var mx = q.type === 'rating' ? survey.scale : 100, mn = q.type === 'rating' ? 1 : 0;
          var Y = function (val) { return 140 - (val - mn) / (mx - mn) * 130; };
          var d = ''; vals.forEach(function (val, i) { if (val === null) return; d += (d ? ' L ' : 'M ') + X(i) + ' ' + Y(val); });
          var fmtv = function (val) { return val === null ? 'Hidden' : (q.type === 'rating' ? val.toFixed(1) : Math.round(val) + '%'); };
          return { title: q.text, latest: 'Latest: ' + fmtv(vals[tn - 1]) + (q.type === 'rating' ? ' of ' + survey.scale : ' said yes'), aria: q.text + ': ' + vals.map(fmtv).join(', '), d: d,
            pts: vals.map(function (val, i) { var left = X(i) / 6; var top = val === null ? 140 : Y(val) * 150 / 180;
              return { v: fmtv(val), label: 'Round ' + rNum(survey, chrono[i]),
                dot: 'position: absolute; width: 12px; height: 12px; border-radius: 999px; background: #18181B; left: calc(' + left + '% - 6px); top: ' + (top - 6) + 'px; ' + (val === null ? 'display: none' : ''),
                val: 'position: absolute; transform: translateX(-50%); left: ' + left + '%; top: ' + (top - 28) + 'px; font-size: 12px; font-weight: 700',
                lab: 'position: absolute; transform: translateX(-50%); left: ' + left + '%; top: 156px; font-size: 12px; color: #3F3F46; white-space: nowrap' }; }) };
        });
        var skipped = survey.qs.filter(function (q) { return q.type === 'text' || q.type === 'choice'; }).length;
        var small = chrono.filter(function (rr) { return rr.resp < MIN; }).length;
        v.trSkipped = true;
        v.trSkippedText = (curRound(survey) ? 'The open round joins the line when it closes. ' : '') + (skipped > 0 ? 'Written answers have no trend; read them per round. ' : '') + (small > 0 ? 'Rounds with fewer than ' + MIN + ' answers show as Hidden.' : '');
      }
    }

    // back label: always the page Back returns to
    var prevPg = s.stack[s.stack.length - 1];
    var label = function (pg) { if (!pg || pg.view === 'list') return 'Surveys'; var x = data.filter(function (y) { return y.id === pg.sel; })[0];
      if (pg.view === 'page') return x ? x.title : 'Survey';
      if (pg.view === 'results') return (x ? x.title + ' ' : '') + (pg.mode === 'trends' && x && x.kind === 'rec' ? 'trends' : 'results');
      return { setup: 'Details', questions: 'Questions', preview: 'Preview', review: 'Publish' }[pg.view] || 'Back'; };
    v.backLabel = label(prevPg);
    v.bCanBack = s.stack.length > 0 && !!prevPg && ['setup', 'questions', 'preview', 'review'].indexOf(prevPg.view) >= 0; v.bNoBack = !v.bCanBack;
    var key = s.view === 'list' ? s.tab : s.view === 'results' || v.isRes ? (s.mode === 'trends' && survey && survey.kind === 'rec' ? 'trends' : 'results') : s.view === 'page' && survey ? (survey.kind === 'rec' ? 'pageRec' : v.stSched ? 'pageSched' : 'pageOpen') : (v.isBuilder && editing ? 'edit' : s.view);
    v.note = NOTES[key] || '';
    return v;
  }

  render() {
    const v = this.vals();
    const backBtn = (
      <button type="button" onClick={v.goBack} {...sx('align-self: flex-start; display: inline-flex; align-items: center; gap: 4px; border: 0; background: transparent; padding: 0; font-size: 14px; font-weight: 600; color: #3F3F46; cursor: pointer')}><Ico d={BACK} size={16} sw={2} style={{ flex: 'none' }} />{v.backLabel}</button>
    );
    const chart = (tr, withRange, height) => (
      <section key={tr.title} style={css(CARD)}>
        <div style={css('display: flex; justify-content: space-between; gap: 12px; align-items: baseline; flex-wrap: wrap')}><h2 style={css('margin: 0; font-size: 17px')}>{tr.title}</h2><span style={css('font-size: 14px; color: #3F3F46')}>{tr.latest}</span></div>
        <div role="img" aria-label={tr.aria} style={css('position: relative; height: ' + height + 'px; margin: 4px 8px 0 8px')}>
          <svg viewBox="0 0 600 180" preserveAspectRatio="none" style={css('position: absolute; inset: 0; width: 100%; height: 150px')} aria-hidden="true"><line x1="0" x2="600" y1="10" y2="10" stroke="#E4E4E7"></line><line x1="0" x2="600" y1="75" y2="75" stroke="#E4E4E7"></line><line x1="0" x2="600" y1="140" y2="140" stroke="#E4E4E7"></line><path d={tr.d} fill="none" stroke="#18181B" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke"></path></svg>
          {tr.pts.map((p, i) => (
            <React.Fragment key={i}>
              <span style={css(p.dot)}></span><span style={css(p.val)}>{p.v}</span><span style={css(p.lab)}>{p.label}</span>{withRange && <span style={css(p.lab2)}>{p.range}</span>}
            </React.Fragment>
          ))}
        </div>
      </section>
    );

    return (
      <div className="it2s" style={css('position: relative; height: 100vh; min-height: 720px; overflow: hidden; background: #F4F4F5; font-family: Inter, system-ui, sans-serif; color: #18181B; display: flex; gap: 0; padding: 0; box-sizing: border-box; align-items: stretch')}>
        <main style={css('flex: 1 1 0; min-width: 0; align-self: stretch; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 16px; padding: 24px 28px; box-sizing: border-box')}>

          {/* ================= LIST: Active, Closed, Drafts ================= */}
          {v.isList && (
            <>
              <section style={css('padding: 6px 2px 0; display: flex; justify-content: space-between; align-items: center; gap: 16px')}><h1 style={css('margin: 0; font-size: 30px; letter-spacing: -0.01em')}>{v.listTitle}</h1>{v.notReportsTab && <button type="button" onClick={v.newSurvey} {...sx('min-height: 44px; padding: 0 20px; border-radius: 999px; border: 0; background: #18181B; color: #FFFFFF; font-size: 15px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 8px')}><Ico d={PLUS} size={17} sw={2} style={{ flex: 'none' }} />New survey</button>}</section>
              {v.notReportsTab && <div role="tablist" aria-label="Survey lists" style={css('display: flex; gap: 28px; flex-wrap: wrap; padding: 0 4px; border-bottom: 1px solid #D4D4D8')}>{v.tabs.map((t) => <button key={t.key} type="button" role="tab" className="tab" aria-selected={t.selected} onClick={t.pick} {...sx(t.style)}>{t.label}</button>)}</div>}
              {v.isReportsTab && (
                <>
                  {v.rpEmpty && (
                    <section aria-label="Reports and Trends" style={css('background: #FFFFFF; border: 2px dashed #A1A1AA; border-radius: 18px; padding: 56px 32px; display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center')}>
                      <div aria-hidden="true" style={css('width: 64px; height: 64px; border-radius: 999px; border: 2px dashed #A1A1AA; background: #F4F4F5; display: flex; align-items: center; justify-content: center; color: #52525B')}><Ico d="M4 20V10M10 20V4M16 20v-7M22 20H2" size={28} /></div>
                      <b style={css('font-size: 18px')}>No trends yet</b>
                      <span style={css('max-width: 460px; font-size: 14px; line-height: 1.55; color: #52525B')}>Trends and downloadable reports appear here once a recurring survey has closed its first round.</span>
                    </section>
                  )}
                  {v.rpHas && (
                    <section aria-label="Reports and Trends" style={css('display: flex; flex-direction: column; gap: 16px')}>
                      <div style={css('display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap')}>
                        <div style={css('display: flex; flex-direction: column; gap: 4px')}><span style={css('font-size: 17px; font-weight: 700')}>Trends across rounds</span><span style={css('font-size: 14px; color: #3F3F46')}>Recurring surveys only. Pick a survey to see how it moves round by round.</span></div>
                        <div style={css('position: relative')}>
                          <button type="button" onClick={v.rpToggleMenu} aria-expanded={v.rpMenuExp} {...sx('min-height: 44px; padding: 0 20px; border-radius: 999px; border: 0; background: #18181B; color: #FFFFFF; font-size: 15px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 8px')}><Ico d={DOWNLOAD} size={17} sw={2} style={{ flex: 'none' }} />Download report ▾</button>
                          {v.rpMenu && (
                            <div role="menu" aria-label="Download report" style={css('position: absolute; right: 0; top: calc(100% + 8px); z-index: 12; width: 290px; background: #FFFFFF; border: 2px solid #18181B; border-radius: 18px; padding: 8px; display: flex; flex-direction: column; gap: 2px; box-sizing: border-box')}>
                              {v.rpDl.map((o) => <button key={o.label} type="button" role="menuitem" className="rw" onClick={o.pick} {...sx('display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 10px 12px; border: 0; border-radius: 12px; background: transparent; text-align: left; cursor: pointer; color: #18181B')}><b style={css('font-size: 14px')}>{o.label}</b><span style={css('font-size: 12px; color: #52525B')}>{o.sub}</span></button>)}
                            </div>
                          )}
                        </div>
                      </div>
                      <div style={css('position: relative; align-self: flex-start')}>
                        <button type="button" onClick={v.rpToggleSv} aria-haspopup="listbox" aria-expanded={v.rpSvExp} aria-label="Recurring survey" {...sx('display: inline-flex; align-items: center; justify-content: space-between; gap: 14px; min-width: 280px; min-height: 44px; padding: 0 16px; border-radius: 14px; border: 1.5px solid #A1A1AA; background: #FFFFFF; color: #18181B; font-size: 15px; font-weight: 700; cursor: pointer')}><span>{v.rpSelLabel}</span><span aria-hidden="true">▾</span></button>
                        {v.rpSvMenu && (
                          <div role="listbox" aria-label="Recurring surveys" style={css('position: absolute; left: 0; top: calc(100% + 6px); z-index: 12; min-width: 100%; background: #FFFFFF; border: 2px solid #18181B; border-radius: 14px; padding: 8px; display: flex; flex-direction: column; gap: 2px; box-sizing: border-box')}>
                            {v.rpChips.map((c) => <button key={c.key} type="button" role="option" className="rw" aria-selected={c.pressed} onClick={c.pick} {...sx(c.style)}><span style={css('flex: 1; text-align: left')}>{c.label}</span><span aria-hidden="true">{c.tick}</span></button>)}
                          </div>
                        )}
                      </div>
                      <div style={css('display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px')}>
                        {v.rpKpis.map((k) => <div key={k.label} style={css('background: #FFFFFF; border: 2px solid #D4D4D8; border-radius: 18px; padding: 16px 18px; display: flex; flex-direction: column; gap: 4px')}><span style={css('font-size: 13px; color: #52525B')}>{k.label}</span><b style={css('font-size: 28px; letter-spacing: -0.01em')}>{k.value}</b><span style={css('font-size: 13px; font-weight: 600; color: #3F3F46')}>{k.delta}</span></div>)}
                      </div>
                      {v.rpCharts.map((tr) => chart(tr, true, 200))}
                      <section aria-label="Round by round" style={css('background: #FFFFFF; border: 2px solid #D4D4D8; border-radius: 18px; overflow: hidden')}>
                        <div style={css('padding: 16px 18px 10px')}><h2 style={css('margin: 0; font-size: 17px')}>Round by round</h2></div>
                        <div role="row" style={css('display: flex; gap: 12px; padding: 8px 18px; background: #FAFAFA; border-top: 1px solid #D4D4D8; font-size: 13px; color: #3F3F46')}><span style={css('flex: 1; min-width: 0')}>Round</span><span style={css('width: 110px; flex: none')}>Answered</span><span style={css('width: 110px; flex: none')}>Response rate</span><span style={css('width: 120px; flex: none')}>{v.rpCol1}</span><span style={css('width: 120px; flex: none')}>{v.rpCol2}</span></div>
                        {v.rpRows.map((r) => <div key={r.round} role="row" style={css('display: flex; gap: 12px; align-items: center; padding: 12px 18px; border-top: 1px solid #E4E4E7; font-size: 14px')}><span style={css('flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px')}><b>{r.round}</b><span style={css('font-size: 13px; color: #52525B')}>{r.dates}</span></span><span style={css('width: 110px; flex: none')}>{r.answered}</span><span style={css('width: 110px; flex: none')}>{r.rate}</span><span style={css('width: 120px; flex: none; font-weight: 600')}>{r.c1}</span><span style={css('width: 120px; flex: none; font-weight: 600')}>{r.c2}</span></div>)}
                      </section>
                      <span style={css('font-size: 13px; color: #52525B')}>{v.rpNote}</span>
                    </section>
                  )}
                </>
              )}
              {v.notReportsTab && (
                <>
                  {v.isActiveTab && <div role="group" aria-label="Show" style={css('display: flex; gap: 8px; flex-wrap: wrap')}>{v.chips.map((c) => <button key={c.key} type="button" className="chip" aria-pressed={c.pressed} onClick={c.pick} {...sx(c.style)}>{c.label}</button>)}</div>}
                  <section style={css('background: #FFFFFF; border: 2px solid #D4D4D8; border-radius: 18px; overflow: hidden')}>
                    {v.rows.map((r) => (
                      <button key={r.key} type="button" className="rw" onClick={r.open} {...sx(r.style)}>
                        <Ico d={r.icon} size={22} stroke="#52525B" style={{ flex: 'none' }} />
                        <span style={css('flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px')}><b style={css('font-size: 15px; font-weight: 700')}>{r.title}</b><span style={css('font-size: 13px; color: #52525B')}>{r.sub}</span></span>
                        {r.hasMeter && <span style={css('flex: none; width: 170px; display: flex; flex-direction: column; gap: 6px; font-variant-numeric: tabular-nums')}><span aria-hidden="true" style={css('display: block; height: 8px; border-radius: 999px; background: #E4E4E7; overflow: hidden')}><span style={css(r.bar)}></span></span><span style={css('font-size: 13px; color: #3F3F46; text-align: right')}>{r.meter}</span></span>}
                        {r.hasPill && <span style={css(r.pillStyle)}>{r.pill}</span>}
                        {r.hasRight && <span style={css('flex: none; font-size: 14px; color: #3F3F46; font-variant-numeric: tabular-nums')}>{r.right}</span>}
                      </button>
                    ))}
                    {v.noRows && (
                      <div style={css('padding: 48px 24px; display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center')}>
                        <div aria-hidden="true" style={css('width: 64px; height: 64px; border-radius: 999px; border: 2px dashed #A1A1AA; background: #F4F4F5; display: flex; align-items: center; justify-content: center; color: #52525B')}><Ico d={IC.clip} size={28} /></div>
                        <b style={css('font-size: 18px')}>{v.emptyTitle}</b>
                        <span style={css('max-width: 440px; font-size: 14px; line-height: 1.55; color: #52525B')}>{v.emptyText}</span>
                        {v.emptyCta && <button type="button" onClick={v.newSurvey} {...sx('margin-top: 6px; min-height: 44px; padding: 0 22px; border-radius: 999px; border: 0; background: #18181B; color: #FFFFFF; font-size: 15px; font-weight: 700; cursor: pointer')}>New survey</button>}
                      </div>
                    )}
                  </section>
                  {v.hasTabNote && <span style={css('display: flex; align-items: center; gap: 6px; font-size: 13px; color: #52525B')}><Ico d={HELP} size={15} sw={2} style={{ flex: 'none' }} />{v.tabNote}</span>}
                </>
              )}
              <div role="group" aria-label="Prototype state (not part of the design)" style={css('position: fixed; bottom: 16px; left: 50%; transform: translateX(-50%); z-index: 8; white-space: nowrap; display: flex; align-items: center; gap: 4px; padding: 6px 10px; border: 1px dashed #A9C5EC; border-radius: 10px; background: #F8FBFF; color: #1F5FAE; font-size: 11px')}>
                <span style={css('font-weight: 700; letter-spacing: 0.06em; margin-right: 8px')}>PROTOTYPE STATE</span>
                {v.showRoleBar && <><span style={css('margin-right: 2px')}>Signed in as</span>{v.roleOpts.map((o) => <button key={o.label} type="button" onClick={o.pick} aria-pressed={o.pressed} {...sx(o.style)}>{o.label}</button>)}</>}
                <span style={css('margin: 0 2px 0 12px')}>Surveys</span>
                {v.dataOpts.map((o) => <button key={o.label} type="button" onClick={o.pick} aria-pressed={o.pressed} {...sx(o.style)}>{o.label}</button>)}
              </div>
            </>
          )}

          {/* ================= BUILDER (new, draft, edit) ================= */}
          {v.isBuilder && (
            <>
              <section style={css('padding: 6px 2px 0; display: flex; flex-direction: column; gap: 6px')}>{backBtn}<div style={css('display: flex; justify-content: space-between; align-items: center; gap: 12px')}><h1 style={css('margin: 0; font-size: 30px; letter-spacing: -0.01em')}>{v.bHeading}</h1>{v.canSaveDraft && <button type="button" className="sec" onClick={v.saveDraft} {...sx(SEC_BTN)}><Ico d={IC.pencil} size={16} sw={2} style={{ flex: 'none' }} />Save draft</button>}</div></section>
              <nav aria-label="Progress" style={css('display: flex; flex-direction: column; gap: 8px')}><span style={css('font-size: 13px; font-weight: 600; color: #52525B')}>{v.stepCount}</span><ol style={css(v.stepGrid)}>{v.steps.map((st) => <li key={st.key}><button type="button" onClick={st.go} aria-current={st.current} aria-label={st.aria} {...sx('width: 100%; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 0; border: 0; background: transparent; font: inherit; color: #18181B; cursor: pointer; text-align: left')}><span style={css(st.bar)}></span><span style={css(st.lbl)}>{st.label}</span></button></li>)}</ol></nav>

              {v.isSetup && (
                <>
                  {v.showTypeCards && <div role="radiogroup" aria-label="Survey type" style={css('display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px')}>{v.typeCards.map((tc) => <button key={tc.key} type="button" role="radio" aria-checked={tc.checked} onClick={tc.pick} {...sx(tc.style)}><b style={css('font-size: 16px')}>{tc.label}</b><span style={css('font-size: 14px; color: #3F3F46; font-weight: 400')}>{tc.hint}</span></button>)}</div>}
                  <section style={css(CARD + '; gap: 18px')}>
                    <label style={css('display: flex; flex-direction: column; gap: 6px; font-size: 14px; font-weight: 700')}>Title<input type="text" value={v.bTitle} onChange={v.setTitle} style={css('min-height: 44px; padding: 0 12px; border: 1.5px solid #A1A1AA; border-radius: 10px; font-size: 15px; font-weight: 400; background: #FFFFFF; box-sizing: border-box')} /></label>
                    <label style={css('display: flex; flex-direction: column; gap: 6px; font-size: 14px; font-weight: 700')}>Short description<textarea rows={2} maxLength={160} value={v.bDesc} onChange={v.setDesc} placeholder="One line people see on the survey card, e.g. Tell us how the offsite went." style={css('padding: 10px 12px; border: 1.5px solid #A1A1AA; border-radius: 10px; font-weight: 400; font-size: 15px; line-height: 1.5; resize: vertical')}></textarea><span style={css('font-size: 13px; font-weight: 400; color: #52525B')}>Shown on the survey card in Surveys. {v.descCount} / 160</span></label>
                    <span style={css('display: flex; align-items: center; gap: 6px; font-size: 13px; color: #52525B')}><Ico d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 3a4 4 0 0 1 0 8M22 21c0-3-2-5-5-6" size={16} sw={2} style={{ flex: 'none' }} />Goes to all employees</span>
                  </section>
                  {v.showDates && (
                    <section style={css(CARD + '; gap: 14px')}>
                      <div style={css('display: flex; flex-direction: column; gap: 4px')}><b style={css('font-size: 16px')}>{v.datesTitle}</b>{v.bRec && <span style={css('font-size: 14px; color: #3F3F46')}>A round is one run of the same questions. Add the next round later from the survey’s page.</span>}</div>
                      <div style={css('display: flex; gap: 16px; flex-wrap: wrap; align-items: flex-end')}>
                        {v.bRec && <span style={css('flex: 0 0 96px; min-height: 44px; display: flex; align-items: center; font-size: 16px; font-weight: 700')}>Round 1</span>}
                        <label style={css('flex: 0 1 220px; display: flex; flex-direction: column; gap: 6px; font-size: 14px; font-weight: 700')}>Opens<input type="date" value={v.bStart} onChange={v.setStart} style={css(DATE_INPUT)} /></label>
                        <label style={css('flex: 0 1 220px; display: flex; flex-direction: column; gap: 6px; font-size: 14px; font-weight: 700')}>Closes<input type="date" value={v.bEnd} onChange={v.setEnd} disabled={v.bNoEnd} style={css(v.endInputStyle)} /></label>
                      </div>
                      <label style={css('display: inline-flex; align-items: center; gap: 8px; font-size: 14px')}><input type="checkbox" checked={v.bNoEnd} onChange={v.toggleNoEnd} style={css('width: 18px; height: 18px')} />No closing date, stays open until I close it</label>
                      <span style={css('font-size: 13px; color: #52525B')}>{v.whenHint}</span>
                    </section>
                  )}
                  {v.isEditMode && <span style={css('display: flex; align-items: center; gap: 6px; font-size: 13px; color: #52525B')}><Ico d={HELP} size={15} sw={2} style={{ flex: 'none' }} />{v.editDatesNote}</span>}
                </>
              )}

              {v.isQuestions && (
                <>
                  {v.qsEditable && (
                    <>
                      <section style={css(CARD + '; flex-direction: row; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px')}><div style={css('display: flex; flex-direction: column; gap: 4px')}><b style={css('font-size: 16px')}>Rating scale for this survey</b><span style={css('font-size: 14px; color: #3F3F46')}>One scale for every rating question, so averages and trends stay comparable.</span></div>
                        <div role="radiogroup" aria-label="Rating scale" style={css('display: flex; gap: 8px')}>{v.scaleOpts.map((so) => <button key={so.key} type="button" role="radio" aria-checked={so.checked} onClick={so.pick} {...sx(so.style)}>{so.label}</button>)}</div></section>
                      <section style={css('display: flex; flex-direction: column; gap: 12px')}>
                        {v.bQs.map((q, qi) => (
                          <div key={qi} style={css('background: #FFFFFF; border: 2px solid #D4D4D8; border-radius: 18px; padding: 14px 14px 14px 18px; display: flex; flex-direction: column; gap: 12px')}>
                            <div style={css('display: flex; align-items: center; gap: 12px; min-height: 32px')}>
                              <span style={css('flex: 1; min-width: 0; display: flex; align-items: baseline; gap: 8px')}><b style={css('font-size: 14px; white-space: nowrap')}>Question {q.n}</b>{q.collapsed && <span style={css('min-width: 0; font-size: 14px; color: #3F3F46; white-space: nowrap; overflow: hidden; text-overflow: ellipsis')}>{q.summary}</span>}</span>
                              <span style={css('font-size: 12px; font-weight: 600; padding: 3px 10px; border-radius: 999px; background: #F4F4F5; color: #3F3F46; white-space: nowrap')}>{q.kind}</span>
                              <span style={css('display: flex; align-items: center; gap: 2px')}>
                                {q.canUp && <button type="button" className="qi" onClick={q.up} aria-label={q.upLabel} title="Move up" {...sx('width: 32px; height: 32px; flex: none; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 8px; cursor: pointer; padding: 0')}><Ico d="M12 19V5M6 11l6-6 6 6" size={18} sw={2} /></button>}
                                {q.canDown && <button type="button" className="qi" onClick={q.down} aria-label={q.downLabel} title="Move down" {...sx('width: 32px; height: 32px; flex: none; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 8px; cursor: pointer; padding: 0')}><Ico d="M12 5v14M6 13l6 6 6-6" size={18} sw={2} /></button>}
                                <button type="button" className="qi" onClick={q.toggle} aria-expanded={q.expanded} aria-label={q.toggleLabel} title={q.toggleTitle} {...sx('width: 32px; height: 32px; flex: none; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 8px; cursor: pointer; padding: 0')}><span style={{ display: 'flex', transform: q.chev }}><Ico d="M6 9l6 6 6-6" size={18} sw={2} /></span></button>
                                <button type="button" className="qi" onClick={q.remove} aria-label={q.removeLabel} title="Delete question" {...sx('width: 32px; height: 32px; flex: none; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 8px; cursor: pointer; padding: 0')}><Ico d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" size={18} sw={2} /></button>
                              </span>
                            </div>
                            {q.open && (
                              <div style={css('display: flex; flex-direction: column; gap: 12px')}>
                                <div style={css('display: flex; gap: 10px; align-items: flex-end; flex-wrap: wrap')}>
                                  <label style={css('flex: 1 1 360px; display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 700')}>Question text<input type="text" value={q.text} onChange={q.setText} style={css('min-height: 44px; padding: 0 14px; border: 1.5px solid #A1A1AA; border-radius: 10px; font-size: 15px; font-weight: 400')} /></label>
                                  <label style={css('flex: 0 0 200px; display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 700')}>Answer type<select value={q.type} onChange={q.setType} style={css('min-height: 44px; padding: 0 12px; border: 1.5px solid #A1A1AA; border-radius: 10px; background: #FFFFFF; font-size: 15px; font-weight: 400')}><option value="rating">Rating</option><option value="choice">Single choice</option><option value="yesno">Yes or no</option><option value="text">Written answer</option></select></label>
                                </div>
                                {q.isRating && <div aria-hidden="true" style={css('display: flex; gap: 6px; flex-wrap: wrap; align-items: center; padding: 10px 12px; border-radius: 12px; background: #F4F4F5')}><span style={css('font-size: 12px; font-weight: 600; color: #52525B; margin-right: 4px')}>People see</span>{q.preview.map((pv) => <span key={pv.n} style={css('width: 30px; height: 30px; box-sizing: border-box; border-radius: 999px; border: 1.5px solid #A1A1AA; background: #FFFFFF; display: inline-flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700')}>{pv.n}</span>)}<span style={css('font-size: 12px; color: #52525B; margin-left: 4px')}>Scale set above</span></div>}
                                {q.isChoice && (
                                  <div role="group" aria-label="Options" style={css('display: flex; flex-direction: column; gap: 8px; padding-left: 4px')}>
                                    {q.opts.map((o, oi) => <div key={oi} style={css('display: flex; gap: 8px; align-items: center')}><span aria-hidden="true" style={css('width: 18px; height: 18px; flex: none; border-radius: 999px; border: 2px solid #A1A1AA')}></span><input type="text" aria-label={o.aria} value={o.text} onChange={o.set} style={css('flex: 1; min-height: 40px; padding: 0 12px; border: 1.5px solid #D4D4D8; border-radius: 10px; font-size: 15px')} /><button type="button" onClick={o.remove} aria-label={o.removeAria} {...sx('width: 40px; height: 40px; border-radius: 999px; border: 0; background: transparent; cursor: pointer; font-size: 18px')}>×</button></div>)}
                                    <button type="button" onClick={q.addOpt} {...sx('align-self: flex-start; min-height: 36px; padding: 0 14px; border-radius: 999px; border: 1.5px dashed #A1A1AA; background: #FFFFFF; font-size: 14px; font-weight: 600; cursor: pointer')}>+ Add option</button>
                                  </div>
                                )}
                                {q.hasHint && <span style={css('font-size: 13px; color: #52525B')}>{q.hint}</span>}
                              </div>
                            )}
                          </div>
                        ))}
                      </section>
                      <div style={css('display: flex; align-items: center; gap: 8px; flex-wrap: wrap')}><span style={css('font-size: 14px; font-weight: 600; color: #3F3F46')}>Add a question:</span>{v.addTypes.map((at) => <button key={at.key} type="button" className="sec" onClick={at.add} {...sx('min-height: 40px; padding: 0 14px; border-radius: 999px; border: 2px solid #D4D4D8; background: #FFFFFF; color: #18181B; font-size: 14px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;border-style: dashed; border-color: #A1A1AA')}>+ {at.label}</button>)}</div>
                      <span style={css('display: flex; align-items: center; gap: 6px; font-size: 13px; color: #52525B')}><Lock />{v.lockNote}</span>
                    </>
                  )}
                  {v.qsLocked && (
                    <section style={css(CARD)}><div style={css('display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap')}><b style={css('font-size: 16px')}>Questions</b><span style={css('display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: #52525B')}><Lock />Locked: this survey has already run. To change questions, create a new survey.</span></div><ol style={css('margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 6px; line-height: 1.5')}>{v.lockedQs.map((q, i) => <li key={i}>{q.text} <span style={css('color: #52525B')}>· {q.kind}</span></li>)}</ol></section>
                  )}
                </>
              )}

              {v.isPreview && (
                <>
                  <span style={css('font-size: 15px; color: #3F3F46')}>How employees see it: the same full-screen view they answer in. Click answers and step through with Next.</span>
                  <section aria-label="Employee preview" style={css('border: 2px solid #D4D4D8; border-radius: 20px; overflow: hidden; background: #FFFFFF; display: flex; flex-direction: column; min-height: 560px')}>
                    <header style={css('display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; padding: 14px 24px; border-bottom: 1px solid #E4E4E7')}>
                      <span style={css('justify-self: start; display: inline-flex; align-items: center; gap: 6px; min-height: 38px; padding: 0 14px 0 10px; border-radius: 999px; border: 2px solid #D4D4D8; font-size: 14px; font-weight: 700')}><Ico d="M6 6l12 12M18 6L6 18" size={16} sw={2} style={{ flex: 'none' }} />Exit</span>
                      <span style={css('display: flex; flex-direction: column; align-items: center; gap: 8px')}><b style={css('font-size: 16px; text-align: center')}>{v.bTitle}</b><span aria-hidden="true" style={css('display: block; width: 220px; max-width: 40vw; height: 6px; border-radius: 999px; background: #E4E4E7; overflow: hidden')}><span style={css(v.pvBar)}></span></span></span>
                      <span style={css('justify-self: end; font-size: 14px; font-weight: 600; color: #52525B')}>{v.pvStep}</span>
                    </header>
                    <div style={css('flex: 1 1 auto; display: flex; flex-direction: column; justify-content: center; align-items: stretch; gap: 28px; padding: 40px 28px')}>
                      <h2 style={css('margin: 0; font-size: 30px; line-height: 1.25; letter-spacing: -0.01em; text-align: center')}>{v.pvText}</h2>
                      {v.pvRating && <div style={css('display: flex; flex-direction: column; gap: 10px; align-items: center')}><div role="radiogroup" aria-label="Preview answer" style={css('display: flex; gap: 10px; flex-wrap: wrap; justify-content: center')}>{v.pvNums.map((n) => <button key={n.n} type="button" role="radio" aria-checked={n.checked} onClick={n.pick} {...sx(n.style)}>{n.n}</button>)}</div><div style={css('width: 100%; max-width: 560px; display: flex; justify-content: space-between; font-size: 13px; color: #52525B')}><span>Lowest</span><span>Highest</span></div></div>}
                      {v.pvChoice && <div role="radiogroup" aria-label="Preview answer" style={css('display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 520px; align-self: center')}>{v.pvOpts.map((o, oi) => <button key={oi} type="button" role="radio" aria-checked={o.checked} onClick={o.pick} {...sx(o.style)}><span aria-hidden="true" style={css(o.dot)}></span>{o.t}</button>)}</div>}
                      {v.pvYesNo && <div role="radiogroup" aria-label="Preview answer" style={css('display: flex; gap: 12px; justify-content: center')}>{v.pvYN.map((o) => <button key={o.t} type="button" role="radio" aria-checked={o.checked} onClick={o.pick} {...sx(o.style)}>{o.t}</button>)}</div>}
                      {v.pvOpen && <div style={css('display: flex; flex-direction: column; gap: 12px; width: 100%; max-width: 560px; align-self: center')}><div style={css('display: flex; align-items: center; gap: 14px; padding: 12px 16px; border-radius: 16px; background: #F4F4F5')}><div aria-hidden="true" style={css('width: 56px; height: 56px; flex: none; border-radius: 999px; border: 2px dashed #A1A1AA; background: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 600; color: #52525B')}>Mascot</div><span style={css('font-size: 14px; line-height: 1.5; color: #3F3F46')}>Keep names and details general if you’d rather not be recognised.</span></div><div style={css('min-height: 120px; border: 1.5px solid #A1A1AA; border-radius: 12px; padding: 12px 14px; color: #71717A; box-sizing: border-box')}>Type your answer (optional)</div></div>}
                    </div>
                    <footer style={css('display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; padding: 14px 24px; border-top: 1px solid #E4E4E7')}>
                      <span style={css('justify-self: start')}><button type="button" className="sec" onClick={v.pvPrev} aria-disabled={v.pvPrevOff} {...sx(v.pvPrevStyle)}>Back</button></span>
                      <span style={css('display: flex; align-items: center; gap: 6px; font-size: 13px; color: #52525B')}><Lock />Nobody sees who answered, or who didn’t.</span>
                      <button type="button" onClick={v.pvNext} aria-disabled={v.pvNextOff} {...sx('justify-self: end; ' + v.pvNextStyle)}>{v.pvNextLabel}</button>
                    </footer>
                  </section>
                </>
              )}

              {v.isReview && (
                <>
                  <section style={css('background: #FFFFFF; border: 2px solid #D4D4D8; border-radius: 18px; padding: 22px; display: flex; flex-direction: column; gap: 18px')}>
                    <div style={css('display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap')}><div style={css('display: flex; flex-direction: column; gap: 4px; min-width: 0')}><span style={css('font-size: 12px; font-weight: 700; letter-spacing: .05em; color: #71717A')}>READY TO PUBLISH</span><b style={css('font-size: 22px; line-height: 1.25')}>{v.sumTitle}</b>{v.sumHasDesc && <span style={css('font-size: 14px; color: #52525B; line-height: 1.45')}>{v.sumDesc}</span>}</div><span style={css('flex: none; font-size: 13px; font-weight: 700; padding: 5px 12px; border-radius: 999px; background: #18181B; color: #FFFFFF')}>{v.sumType}</span></div>
                    <div style={css('display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px')}>
                      {[v.sumOpens, v.sumCloses, v.sumWho].map((c) => <div key={c.label} style={css('display: flex; flex-direction: column; gap: 4px; padding: 14px 16px; border-radius: 14px; background: #F4F4F5')}><span style={css('font-size: 12px; font-weight: 700; letter-spacing: .05em; color: #71717A')}>{c.label}</span><b style={css('font-size: 16px')}>{c.value}</b><span style={css('font-size: 13px; color: #52525B')}>{c.sub}</span></div>)}
                    </div>
                    <div style={css('display: flex; flex-direction: column; gap: 10px; border-top: 1px solid #E4E4E7; padding-top: 16px')}><div style={css('display: flex; justify-content: space-between; align-items: center; gap: 12px')}><span style={css('font-size: 12px; font-weight: 700; letter-spacing: .05em; color: #71717A')}>{v.sumQHead}</span><button type="button" onClick={v.sumEditQs} {...sx('border: 0; background: transparent; padding: 4px 0; font-size: 14px; font-weight: 700; color: #18181B; text-decoration: underline; text-underline-offset: 3px; cursor: pointer')}>Edit questions</button></div><ol style={css('margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 6px')}>{v.sumQs.map((sq) => <li key={sq.n} style={css('display: flex; align-items: center; gap: 12px; padding: 10px 12px; border: 1.5px solid #E4E4E7; border-radius: 12px')}><span style={css('flex: none; width: 24px; height: 24px; border-radius: 999px; background: #F4F4F5; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700')}>{sq.n}</span><span style={css('flex: 1; min-width: 0; font-size: 15px')}>{sq.text}</span><span style={css('flex: none; font-size: 12px; font-weight: 700; padding: 3px 9px; border-radius: 999px; border: 1.5px solid #D4D4D8; color: #3F3F46; white-space: nowrap')}>{sq.kind}</span></li>)}</ol></div>
                  </section>
                  <span style={css('display: flex; align-items: center; gap: 6px; font-size: 13px; color: #52525B')}><Ico d={HELP} size={15} sw={2} style={{ flex: 'none' }} />After publishing you get the Teams message and link to share.</span>
                </>
              )}

              <div style={css('display: flex; justify-content: space-between; gap: 10px')}>{v.bCanBack && <button type="button" className="sec" onClick={v.goBack} {...sx('min-height: 44px; padding: 0 18px; border-radius: 999px; border: 2px solid #D4D4D8; background: #FFFFFF; color: #18181B; font-size: 15px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 8px')}>Back</button>}{v.bNoBack && <span></span>}<button type="button" onClick={v.bNext} {...sx(PRI_BTN)}>{v.bNextLabel}</button></div>
            </>
          )}

          {/* ================= PUBLISHED: success page ================= */}
          {v.isDone && (
            <>
              <section role="status" style={css(CARD + '; background: #F4F4F5; gap: 8px')}><div style={css('display: flex; align-items: center; gap: 10px')}><Ico d="M5 12l5 5 9-9" size={26} sw={2} style={{ flex: 'none' }} /><h1 style={css('margin: 0; font-size: 26px')}>{v.doneTitle}</h1></div><span style={css('font-size: 15px; color: #3F3F46')}>{v.doneSub}</span></section>
              <section style={css(CARD + '; border-color: #18181B')}>
                <div style={css('display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap')}><div style={css('display: flex; flex-direction: column; gap: 4px')}><b style={css('font-size: 16px')}>Share it in Teams</b><span style={css('font-size: 14px; color: #3F3F46')}>{v.doneShareSub}</span></div><button type="button" onClick={v.copyPost} {...sx('min-height: 40px; padding: 0 16px; border-radius: 999px; border: 0; background: #18181B; color: #FFFFFF; font-size: 14px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px')}><Copy />Copy message and link</button></div>
                <textarea rows={2} aria-label="Teams message" value={v.donePost} onChange={v.setDonePost} style={css('padding: 12px 14px; border: 1.5px solid #D4D4D8; border-radius: 12px; line-height: 1.55; background: #FAFAFA; font-size: 15px; resize: vertical')}></textarea><a href="#" style={css('color: #1F5FAE; font-weight: 600; word-break: break-all; font-size: 14px')}>{v.postLink}</a>
                <span style={css('font-size: 13px; color: #52525B')}>You can copy it again anytime from the survey’s page.</span>
              </section>
              <div style={css('display: flex; gap: 10px; flex-wrap: wrap')}><button type="button" onClick={v.goToSurvey} {...sx(PRI_BTN)}>Go to survey</button><button type="button" className="sec" onClick={v.backToSurveys} {...sx('min-height: 44px; padding: 0 18px; border-radius: 999px; border: 2px solid #D4D4D8; background: #FFFFFF; color: #18181B; font-size: 15px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 8px')}>Back to Surveys</button></div>
            </>
          )}

          {/* ================= SURVEY PAGE (one-time open or scheduled, recurring) ================= */}
          {v.isPage && (
            <>
              <section style={css('padding: 6px 2px 0; display: flex; flex-direction: column; gap: 6px')}>{backBtn}<div style={css('display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap')}><div style={css('display: flex; flex-direction: column; gap: 4px')}><span style={css('display: flex; align-items: center; gap: 10px; flex-wrap: wrap')}><h1 style={css('margin: 0; font-size: 30px; letter-spacing: -0.01em')}>{v.pgTitle}</h1>{v.pgHasPill && <span style={css(v.pgPillStyle)}>{v.pgPill}</span>}</span><span style={css('font-size: 15px; color: #52525B')}>{v.pgSub}</span></div>
                <div style={css('display: flex; gap: 8px; flex-wrap: wrap')}>{v.canEdit && <button type="button" className="sec" onClick={v.editSurvey} {...sx(SEC_BTN)}><Ico d={IC.pencil} size={16} sw={2} style={{ flex: 'none' }} />Edit survey</button>}{v.hasTrends && <button type="button" className="sec" onClick={v.toTrends} {...sx(SEC_BTN)}><Ico d={IC.chart} size={17} sw={2} style={{ flex: 'none' }} />Trends</button>}</div></div></section>
              {v.pgRec && <span style={css('display: flex; align-items: center; gap: 6px; font-size: 13px; color: #52525B')}><Ico d={HELP} size={15} sw={2} style={{ flex: 'none' }} />A round is one run of the same questions. Start a new round whenever you want to ask again.</span>}

              {v.stOpen && (
                <section style={css(CARD + '; gap: 14px')}>{v.pgRec && <b style={css('font-size: 16px')}>{v.openHead}</b>}
                  <div style={css('display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px')}>
                    <div style={css('display: flex; flex-direction: column; gap: 8px')}><span style={css('font-size: 14px; font-weight: 600; color: #52525B')}>Answered so far</span><b style={css('font-size: 30px; font-variant-numeric: tabular-nums')}>{v.opAnswered}</b><span aria-hidden="true" style={css('display: block; height: 10px; border-radius: 999px; background: #E4E4E7; overflow: hidden')}><span style={css(v.opBar)}></span></span><span style={css('font-size: 14px; color: #3F3F46')}>{v.opResNote}</span></div>
                    <div style={css('display: flex; flex-direction: column; gap: 8px')}><span style={css('font-size: 14px; font-weight: 600; color: #52525B')}>Closing</span><b style={css('font-size: 22px')}>{v.opClosing}</b><span style={css('font-size: 14px; color: #3F3F46')}>{v.opClosingNote}</span><div style={css('display: flex; gap: 8px; flex-wrap: wrap; margin-top: 4px')}><button type="button" className="sec" onClick={v.openEd} {...sx(SEC_BTN)}>Change closing date</button><button type="button" className="sec" onClick={v.askClose} {...sx(SEC_BTN)}>{v.closeLabel}</button></div></div>
                  </div>
                </section>
              )}

              {v.stSched && <section style={css(CARD + '; border-style: dashed; border-color: #71717A')}><div style={css('display: flex; flex-direction: column; gap: 4px')}><b style={css('font-size: 18px')}>{v.schHead}</b><span style={css('font-size: 14px; color: #3F3F46')}>{v.schSub}</span></div><div style={css('display: flex; gap: 8px; flex-wrap: wrap')}><button type="button" className="sec" onClick={v.openEd} {...sx(SEC_BTN)}>Change dates</button><button type="button" onClick={v.openNow} {...sx(PRI_BTN_SM)}>Open now</button><button type="button" className="sec" onClick={v.askCancel} {...sx(SEC_BTN)}>{v.cancelLabel}</button></div></section>}

              {v.stNone && <section style={css(CARD + '; flex-direction: row; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px')}><div style={css('display: flex; flex-direction: column; gap: 4px')}><b style={css('font-size: 18px')}>No round open</b><span style={css('font-size: 14px; color: #3F3F46')}>{v.noneSub}</span></div><button type="button" onClick={v.addRound} {...sx(PRI_BTN)}><Ico d={PLUS} size={17} sw={2} style={{ flex: 'none' }} />{v.addRoundLabel}</button></section>}

              {v.showEd && (
                <section style={css(CARD)}><b style={css('font-size: 16px')}>{v.edTitle}</b>
                  <div style={css('display: flex; gap: 16px; flex-wrap: wrap; align-items: flex-end')}>{v.edHasRound && <span style={css('flex: 0 0 96px; min-height: 44px; display: flex; align-items: center; font-size: 16px; font-weight: 700')}>{v.edRound}</span>}
                    <label style={css('flex: 0 1 220px; display: flex; flex-direction: column; gap: 6px; font-size: 14px; font-weight: 700')}>Opens<input type="date" value={v.edStart} onChange={v.setEdStart} disabled={v.edStartLocked} style={css(v.edStartStyle)} /></label>
                    <label style={css('flex: 0 1 220px; display: flex; flex-direction: column; gap: 6px; font-size: 14px; font-weight: 700')}>Closes<input type="date" value={v.edEnd} onChange={v.setEdEnd} disabled={v.edNoEnd} style={css(v.edEndStyle)} /></label></div>
                  <label style={css('display: inline-flex; align-items: center; gap: 8px; font-size: 14px')}><input type="checkbox" checked={v.edNoEnd} onChange={v.toggleEdNoEnd} style={css('width: 18px; height: 18px')} />No closing date, stays open until closed</label>
                  <div style={css('display: flex; gap: 8px')}><button type="button" onClick={v.saveEd} {...sx(PRI_BTN_SM)}>Save</button><button type="button" className="sec" onClick={v.cancelBox} {...sx(SEC_BTN)}>Cancel</button></div>
                </section>
              )}
              {v.showConf && <section role="alertdialog" aria-label={v.confTitle} style={css(CARD + '; border-color: #18181B')}><b style={css('font-size: 16px')}>{v.confTitle}</b><span style={css('font-size: 14px; color: #3F3F46')}>{v.confText}</span><div style={css('display: flex; gap: 8px')}><button type="button" onClick={v.confYes} {...sx(PRI_BTN_SM)}>{v.confYesLabel}</button><button type="button" className="sec" onClick={v.cancelBox} {...sx(SEC_BTN)}>{v.confNoLabel}</button></div></section>}

              {v.showShare && <section style={css(CARD)}><div style={css('display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap')}><b style={css('font-size: 16px')}>{v.shareTitle}</b><button type="button" className="sec" onClick={v.copyPost} {...sx(SEC_BTN)}><Copy />Copy message and link</button></div><textarea rows={2} aria-label="Teams message" value={v.pgPost} onChange={v.setPgPost} style={css('padding: 12px 14px; border: 1.5px solid #D4D4D8; border-radius: 12px; line-height: 1.55; background: #FAFAFA; font-size: 15px; resize: vertical')}></textarea><a href="#" style={css('color: #1F5FAE; font-weight: 600; word-break: break-all; font-size: 14px')}>{v.postLink}</a></section>}

              {v.pgRec && (
                <>
                  <h2 style={css('margin: 6px 2px 0; font-size: 18px')}>Rounds</h2>
                  <section style={css('background: #FFFFFF; border: 2px solid #D4D4D8; border-radius: 18px; overflow: hidden')}>
                    {v.rounds.map((r) => <button key={r.key} type="button" className={r.cls} onClick={r.open} aria-disabled={r.inert} {...sx(r.style)}><span style={css('flex: 0 0 96px; font-size: 15px; font-weight: 700')}>{r.label}</span><span style={css('flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px')}><span style={css('font-size: 15px')}>{r.dates}</span><span style={css('font-size: 13px; color: #52525B')}>{r.sub}</span></span><span style={css(r.pillStyle)}>{r.pill}</span></button>)}
                  </section>
                </>
              )}

              <section style={css(CARD)}><div style={css('display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap')}><b style={css('font-size: 16px')}>Questions</b><span style={css('display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: #52525B')}><Lock />{v.qsNote}</span></div><ol style={css('margin: 0; padding-left: 22px; display: flex; flex-direction: column; gap: 6px; line-height: 1.5')}>{v.pgQs.map((q, i) => <li key={i}>{q.text} <span style={css('color: #52525B')}>· {q.kind}</span></li>)}</ol></section>
            </>
          )}

          {/* ================= RESULTS / TRENDS ================= */}
          {v.isRes && (
            <>
              <section style={css('padding: 6px 2px 0; display: flex; flex-direction: column; gap: 6px')}>{backBtn}<div style={css('display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap')}><div style={css('display: flex; flex-direction: column; gap: 4px')}><h1 style={css('margin: 0; font-size: 30px; letter-spacing: -0.01em')}>{v.rsTitle}</h1><span style={css('font-size: 15px; color: #52525B')}>{v.rsSub}</span></div>
                <div style={css('position: relative')}><button type="button" onClick={v.toggleExport} aria-expanded={v.exportExp} {...sx('min-height: 44px; padding: 0 20px; border-radius: 999px; border: 0; background: #18181B; color: #FFFFFF; font-size: 15px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 8px')}><Ico d={DOWNLOAD} size={17} sw={2} style={{ flex: 'none' }} />Export ▾</button>{v.exportMenu && <div role="menu" style={css('position: absolute; right: 0; top: calc(100% + 6px); z-index: 20; min-width: 190px; background: #FFFFFF; border: 2px solid #D4D4D8; border-radius: 14px; padding: 6px; display: flex; flex-direction: column; box-shadow: 0 8px 24px rgba(0,0,0,.08)')}><button type="button" role="menuitem" onClick={v.exXlsx} {...sx('text-align: left; min-height: 40px; padding: 0 12px; border: 0; border-radius: 10px; background: #FFFFFF; font-size: 14px; font-weight: 600; cursor: pointer')}>Excel (.xlsx)</button><button type="button" role="menuitem" onClick={v.exCsv} {...sx('text-align: left; min-height: 40px; padding: 0 12px; border: 0; border-radius: 10px; background: #FFFFFF; font-size: 14px; font-weight: 600; cursor: pointer')}>CSV</button></div>}</div></div></section>
              {v.rsRec && <div role="tablist" aria-label="Results view" style={css('display: flex; gap: 28px; flex-wrap: wrap; padding: 0 4px; border-bottom: 1px solid #D4D4D8')}>{v.rsTabs.map((t) => <button key={t.key} type="button" role="tab" className="tab" aria-selected={t.selected} onClick={t.pick} {...sx(t.style)}>{t.label}</button>)}</div>}
              {v.isResView && (
                <>
                  {v.rsRec && <div style={css('display: flex; align-items: center; gap: 10px; flex-wrap: wrap')}><button type="button" onClick={v.older} aria-label="Older round" aria-disabled={v.olderOff} {...sx(v.olderStyle)}>‹</button><b style={css('min-width: 240px; text-align: center; font-size: 15px')}>{v.roundLabel}</b><button type="button" onClick={v.newer} aria-label="Newer round" aria-disabled={v.newerOff} {...sx(v.newerStyle)}>›</button><span style={css('font-size: 13px; color: #52525B')}>Newest first</span></div>}
                  {v.tooFew && <section style={css('border: 2px dashed #D4D4D8; border-radius: 18px; padding: 36px 24px; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; background: #FFFFFF')}><Ico d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c5 0 9 4.5 10 7-.4 1-1.2 2.3-2.4 3.6M6.6 6.6C4.4 8 2.8 10.1 2 12c1 2.5 5 7 10 7 1.8 0 3.4-.6 4.8-1.4M9.9 9.9a3 3 0 0 0 4.2 4.2" size={28} sw={2} stroke="#52525B" /><b style={css('font-size: 18px')}>{v.tooFewTitle}</b><span style={css('max-width: 520px; font-size: 15px; line-height: 1.55; color: #3F3F46')}>{v.tooFewText}</span></section>}
                  {v.hasSummary && (
                    <div style={css('display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px')}>
                      <section style={css(CARD + '; gap: 6px')}><span style={css('font-size: 14px; font-weight: 600; color: #52525B')}>Response rate</span><b style={css('font-size: 30px; font-variant-numeric: tabular-nums')}>{v.rateBig}</b><span style={css('font-size: 14px; color: #3F3F46')}>{v.rateSub}</span></section>
                      {v.hasAvgCard && <section style={css(CARD + '; gap: 6px')}><span style={css('font-size: 14px; font-weight: 600; color: #52525B')}>{v.avgQ}</span><span style={css('display: flex; align-items: baseline; gap: 8px')}><b style={css('font-size: 30px; font-variant-numeric: tabular-nums')}>{v.avgBig}</b><span style={css('font-size: 14px; color: #3F3F46')}>{v.avgOf}</span></span></section>}
                    </div>
                  )}
                  {v.resQs.map((q) => (
                    <section key={q.title} style={css(CARD)}>
                      <div style={css('display: flex; justify-content: space-between; gap: 12px; align-items: baseline; flex-wrap: wrap')}><h2 style={css('margin: 0; font-size: 17px; line-height: 1.35')}>{q.title}</h2><span style={css('font-size: 14px; color: #3F3F46; white-space: nowrap')}>{q.meta}</span></div>
                      {q.hasAvg && <div style={css('display: flex; align-items: baseline; gap: 8px')}><b style={css('font-size: 30px')}>{q.avg}</b><span style={css('font-size: 14px; color: #3F3F46')}>average {q.avgOf}</span></div>}
                      {q.hasBars && <div style={css('display: flex; flex-direction: column; gap: 6px')}>{q.bars.map((b) => <div key={b.label} style={css('display: grid; grid-template-columns: minmax(80px, 160px) 1fr 90px; gap: 12px; align-items: center; font-size: 14px')}><span>{b.label}</span><span style={css('height: 14px; border-radius: 999px; background: #F4F4F5; overflow: hidden')}><span style={css(b.fill)}></span></span><span style={css('text-align: right; font-variant-numeric: tabular-nums')}><b>{b.count}</b> · {b.pct}</span></div>)}</div>}
                      {q.isText && (
                        <div style={css('display: flex; flex-direction: column; gap: 10px')}>
                          <ul style={css('list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px')}>{q.texts.map((t, i) => <li key={i} style={css('padding: 12px 14px; border-radius: 12px; background: #F4F4F5; line-height: 1.5')}>{t}</li>)}</ul>
                          <nav aria-label="Written answers pages" style={css('display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap')}><span role="status" style={css('font-size: 14px; color: #3F3F46')}>{q.pageInfo}</span><div style={css('display: flex; gap: 6px')}><button type="button" onClick={v.prevPage} aria-disabled={q.prevOff} {...sx(q.prevStyle)}>Previous</button><button type="button" onClick={v.nextPage} aria-disabled={q.nextOff} {...sx(q.nextStyle)}>Next</button></div></nav>
                        </div>
                      )}
                    </section>
                  ))}
                </>
              )}
              {v.isTrView && (
                <>
                  <span style={css('font-size: 14px; color: #3F3F46')}>Trends only compare questions asked the same way in every round. Newest round on the right.</span>
                  {v.trends.map((tr) => chart(tr, false, 180))}
                  {v.trSkipped && <span style={css('font-size: 13px; color: #52525B')}>{v.trSkippedText}</span>}
                </>
              )}
            </>
          )}

          {v.hasToast && <div role="status" className="toast" style={css('position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); padding: 12px 18px; border-radius: 12px; background: #18181B; color: #FFFFFF; font-size: 14px; z-index: 30')}>{v.toast}</div>}

          <div className="cv-note" style={css('margin-top: auto; color: #1F5FAE; font-size: 13px; line-height: 1.4; border-top: 1px dashed #A9C5EC; padding-top: 8px')}>{v.note}</div>
        </main>
      </div>
    );
  }
}
