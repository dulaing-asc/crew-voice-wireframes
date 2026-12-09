import React from 'react';
import { css } from '../lib/css.js';
import Ico, { NavToggleIcon } from '../lib/Ico.jsx';
import { Logo, NavIcon } from '../lib/brand.jsx';
import HRSurveys from './Surveys.jsx';

// IT2-HR-Feedback: HR side menu, Feedback inbox, Topics, and the shell for Surveys / Reports and Trends.
const IC = { q: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01', i: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z', s: 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3', c: 'M4 5h16v11H8l-4 4z', m: 'M4 5h16v11H8l-4 4zM8 9h8M8 12h5' };
const TY = { q: 'Question', i: 'Idea or suggestion', s: 'Idea or suggestion', c: 'Comment or concern', m: 'Comment or concern' };
const TYK = ['q', 'i', 'c'];
const TYP = { 'Question': 'Questions', 'Idea or suggestion': 'Ideas or suggestions', 'Comment or concern': 'Comments or concerns' };
IC.s = IC.i; IC.m = IC.c;
const NAVI = { chart: 'M4 20V10M10 20V4M16 20v-8M3 20h18', inbox: 'M4 13h4l2 3h4l2-3h4M4 13l2-8h12l2 8v6H4z', topics: 'M3 12V4h8l9 9-8 8zM7 8h.01', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', clip: 'M8 4h8v3H8zM6 6h2M16 6h2v14H6V6M9 11h6M9 15h4' };
const TEXTS = { q: ['When do salary reviews happen?', 'Will the hybrid policy change next year?', 'Can I carry over unused leave?', 'Who approves training budgets?', 'Is there a dress code for client visits?', 'How do I change my project allocation?', 'When is the next all-hands?', 'Can I work from abroad for two weeks?', 'How does the referral bonus work?', 'Who do I ask about parental leave?'], i: ['A quiet room for focus work', 'Monthly tech talks open to all teams', 'A buddy system for new joiners', 'Lunch and learn on Fridays', 'A shared calendar for team events', 'Standing desks in the open area', 'One meeting-free hour each day', 'Team lunches once a month', 'A wiki for onboarding docs', 'Bike parking near the entrance'], s: ['Move the all-hands to mornings', 'Share release dates a week earlier', 'Rotate meeting rooms fairly', 'Record meetings for other time zones', 'Publish the holiday calendar earlier', 'A short weekly update from leadership', 'Clear rules for on-call pay', 'Book desks through one app', 'Shorter sprint reviews'], c: ['Weekend releases keep happening without notice', 'Workload has been too high this sprint', 'Too many meetings on Mondays', 'Laptops take too long to replace', 'The VPN drops several times a day', 'Meeting room screens often fail', 'Hard to get time with my lead', 'Onboarding felt rushed', 'Not enough parking spaces', 'Desk booking is confusing'], m: ['The new coffee machine is great', 'Thanks for the year-end party', 'The office plants make a difference', 'Great support from IT this week', 'The new expense tool saves time', 'Loved the hackathon', 'The team offsite was really useful', 'Thanks for the flexible hours', 'Good security training this year'] };
const TOPICS0 = ['Office space', 'Release planning', 'Pay and benefits', 'Learning and growth', 'Workload'];
const MONTHS = [['December', 'Dec', 16, 6], ['November', 'Nov', 18, 0], ['October', 'Oct', 12, 0]];
const REPLIES = { 'When do salary reviews happen?': 'Salary reviews happen in March. Your lead will set up a prep meeting in February.', 'Will the hybrid policy change next year?': 'No. The hybrid policy stays the same for the first half of 2027.', 'Can I carry over unused leave?': 'Yes, up to 5 days into next year. Plan them with your lead.', 'Who approves training budgets?': 'Your practice head approves them. Send the request through your lead.', 'Is there a dress code for client visits?': 'No formal dress code. Dress as the client does, and ask your lead if unsure.', 'How do I change my project allocation?': 'Talk to your lead first. Resourcing reviews requests every month.' };
function makeItems() {
  const keys = Object.keys(TY); const out = []; let id = 0; const used = {};
  MONTHS.forEach(([mo, sh, n, unread], mi) => {
    for (let k = 0; k < n; k++) {
      const t = keys[(k * 7 + mi * 3) % 5]; const pool = TEXTS[t]; used[t] = (used[t] === undefined ? -1 : used[t]) + 1; const tx = pool[used[t] % pool.length];
      const day = Math.max(1, (mi === 0 ? 3 : 30) - Math.floor(k * (mi === 0 ? 3 : 30) / n)); id++;
      const pin = (mi === 1 && [2, 5, 9, 12, 15, 20].includes(k)) || (mi === 0 && [7, 11].includes(k)) || (mi === 2 && k === 4);
      let st = k < unread ? 'unread' : (t === 'q' && k % 3 === 0 ? 'replied' : 'viewed');
      if (pin && st === 'replied') st = 'viewed';
      out.push({ id, t, mo, d: day + ' ' + sh, tx, st, top: k % 4 === 3 ? '' : (t === 'c' || (t === 'q' && k % 2 === 0) ? 'Workload' : TOPICS0[(k + mi) % TOPICS0.length]), pin, reply: st === 'replied' ? REPLIES[tx] : '', rdate: st === 'replied' ? (mi === 0 ? 3 : Math.min(day + 2, 30)) + ' ' + sh : '' });
    }
  });
  return out;
}
function preset(start) {
  const items = makeItems();
  const s = { view: 'inbox', items, topics: TOPICS0.slice(), F: 'All', MF: 'All months', types: [], asc: false, menu: null, sel: null, chk: [], open: { December: true, November: false, October: false }, show: { December: 10, November: 10, October: 10 }, po: true, pp: 0, monthMenu: false, topicMenu: false, bulkNew: '', dTopic: false, reply: '', cardMenu: null, curTopic: null, navCol: false, dlg: null, dlgVal: '', toast: '' };
  if (start === 'surveys') s.view = 'surveys';
  if (start === 'reports') s.view = 'reports';
  if (start === 'topics') s.view = 'topics';
  return s;
}

const PIN = 'M9 3h6l-1 6 3 3v2H7v-2l3-3zM12 14v7';
const PIN_OFF = 'M9 3h6l-1 6 3 3v2H7v-2l3-3zM12 14v7M3 3l18 18';
const CHEVRON = 'M6 9l6 6 6-6';
const PENCIL = 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3';
const TRASH = 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3';

export default class Feedback extends React.Component {
  constructor(props) {
    super(props);
    this.state = preset(props.start || 'inbox');
  }
  componentDidMount() { this.measureHead(); }
  componentDidUpdate() { this.measureHead(); }
  componentWillUnmount() { clearTimeout(this._flT); }
  measureHead() {
    const h = this._hd ? this._hd.offsetHeight : 0;
    if (h !== this.state.hdH) this.setState({ hdH: h });
  }
  render() {
    const S = this.state; const set = (p) => this.setState(p);
    const items = S.items;
    const upd = (ids, fn) => items.map((x) => ids.includes(x.id) ? fn(x) : x);
    const unreadN = items.filter((x) => x.st === 'unread').length;
    const wide = !S.navCol;
    const navBtn = (on) => 'position: relative; display: flex; align-items: center; gap: 12px; width: 100%; min-height: 44px; padding: 0 ' + (wide ? '12px' : '0') + '; justify-content: ' + (wide ? 'flex-start' : 'center') + '; border: 0; border-radius: 999px; font-size: 15px; cursor: pointer; color: #18181B; font-weight: ' + (on ? '700; background: var(--highlight-soft); box-shadow: 0 3px 0 var(--accent-butter)' : '600; background: transparent');
    const inTopics = S.view === 'topics' || S.view === 'topic';
    const proto = !!this.props.proto;
    const rseg = (on) => 'min-height: 24px; padding: 0 9px; border-radius: 999px; font-size: 11px; cursor: pointer; ' + (on ? 'background: #1F5FAE; color: #FFFFFF; border: 1px solid #1F5FAE; font-weight: 700' : 'background: #FFFFFF; color: #1F5FAE; border: 1px solid #A9C5EC; font-weight: 500');
    const roleOpts = [['admin', 'HR Admin'], ['head', 'HR']].map((o) => { const on = (S.role || 'admin') === o[0]; return { label: o[1], pressed: on ? 'true' : 'false', style: rseg(on), pick: () => set(o[0] === 'head' && S.view === 'reports' ? { role: 'head', view: 'inbox', sel: null } : { role: o[0] }) }; });
    const nav = [
      { label: 'Feedback', icon: NAVI.inbox, nav: 'feedback', on: S.view === 'inbox', badge: unreadN, go: () => set({ view: 'inbox', sel: null, cardMenu: null }) },
      { label: 'Topics', icon: NAVI.topics, nav: 'topics', on: inTopics, badge: 0, go: () => set({ view: 'topics', sel: null, chk: [], topicMenu: false }) },
      { label: 'Action items', icon: 'M4 6l2 2 3-3M4 13l2 2 3-3M12 7h8M12 14h8M12 19h8', on: false, badge: 0, go: () => {}, href: 'IT2-HR-Actions.dc.html', hide: proto },
      { label: 'Surveys', icon: NAVI.clip, nav: 'surveys', on: S.view === 'surveys', badge: 0, go: () => set({ view: 'surveys', sel: null, chk: [], cardMenu: null, topicMenu: false, svKey: (S.svKey || 0) + 1 }) },
      { label: 'Reports and Trends', icon: NAVI.chart, nav: 'reports', hide: S.role === 'head', on: S.view === 'reports', badge: 0, go: () => set({ view: 'reports', sel: null, chk: [], cardMenu: null, topicMenu: false, svKey: (S.svKey || 0) + 1 }) }
    ].filter((n) => !n.hide).map((n) => ({ ...n, href: n.href || '#', isLink: !!n.href, current: n.on ? 'page' : 'false', style: navBtn(n.on) + '; box-sizing: border-box', wideBadge: wide && n.badge > 0, dotBadge: !wide && n.badge > 0 }));

    // ---------- inbox ----------
    const stName = (x) => x.st === 'unread' ? 'New' : x.st === 'replied' ? 'Replied' : 'Viewed';
    const typeOk = (x) => (S.view !== 'topic' || x.top === S.curTopic) && (!S.types.length || S.types.includes(TY[x.t])) && (S.F === 'All' || S.F === 'Pinned' || (S.F === 'Unread' ? x.st === 'unread' : S.F === 'Not replied' ? (x.t === 'q' && x.st === 'viewed') : S.F === 'No topic' ? !x.top : stName(x) === S.F));
    const ord = (arr) => S.asc ? arr.slice().reverse() : arr;
    const monOk = (x) => S.MF === 'All months' || x.mo === S.MF;
    const row = (x) => {
      const u = x.st === 'unread'; const on = S.chk.includes(x.id); const selRow = S.sel === x.id;
      const fl = (S.flash || []).includes(x.id);
      return { id: x.id, isNew: !!u, dot: 'width: 8px; height: 8px; flex: none; margin: 0 -4px; border-radius: 999px; background: ' + (u ? '#18181B' : 'transparent'), cls: 'rw' + (u ? ' u' : '') + (fl ? ' fl' : ''), style: 'display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-top: 1px solid #E4E4E7; background: ' + (selRow || on ? '#E4E4E7' : u ? '#F4F4F5' : '#FFFFFF'),
        checked: on ? 'true' : 'false', cbCls: 'cb' + (on || S.chk.length ? ' on' : ''), tick: on ? '✓' : '', selAria: 'Select: ' + x.tx,
        boxStyle: 'width: 22px; height: 22px; flex: none; border-radius: 6px; border: 2px solid ' + (on ? '#18181B' : '#A1A1AA') + '; background: ' + (on ? '#18181B' : '#FFFFFF') + '; color: #FFFFFF; font-size: 13px; font-weight: 700; line-height: 1; padding: 0; cursor: pointer',
        icon: IC[x.t], text: x.tx, sub: TY[x.t] + ' · ' + x.d,
        textStyle: 'font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: ' + (u ? '700' : '500'),
        hasTopic: !!x.top, showTopic: S.view !== 'topic', topic: x.top, tagStyle: 'font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; ' + (fl ? 'font-weight: 800; color: #18181B; text-decoration: underline; text-underline-offset: 3px' : 'font-weight: 500; color: #3F3F46'),
        pinFill: x.pin ? '#18181B' : 'none', pinStroke: x.pin ? '#18181B' : '#A1A1AA', pinAria: x.pin ? 'Unpin' : 'Pin', pinPressed: x.pin ? 'true' : 'false',
        toggleSel: () => set({ chk: on ? S.chk.filter((k) => k !== x.id) : [...S.chk, x.id], topicMenu: false }),
        togglePin: () => set({ items: upd([x.id], (y) => ({ ...y, pin: !y.pin })), toast: x.pin ? 'Unpinned. It’s back in ' + x.mo + '.' : 'Pinned.' }),
        open: () => set({ sel: x.id, dTopic: false, reply: '', items: upd([x.id], (y) => ({ ...y, st: y.st === 'unread' ? 'viewed' : y.st })) }) };
    };
    const hdH = Math.max(0, (S.hdH || 0) - 24);
    const headBase = 'position: sticky; top: ' + (hdH + 38) + 'px; z-index: 2; display: flex; align-items: center; gap: 12px; border-top: 2px solid #A1A1AA; border-bottom: 1px solid #A1A1AA; margin-bottom: -1px; padding: 5px 16px; background: #E4E4E7; ';
    const boxSt = (on, part) => 'width: 22px; height: 22px; flex: none; border-radius: 6px; border: 2px solid ' + (on || part ? '#18181B' : '#A1A1AA') + '; background: ' + (on ? '#18181B' : '#FFFFFF') + '; color: ' + (on ? '#FFFFFF' : '#18181B') + '; font-size: 13px; font-weight: 700; line-height: 1; padding: 0; cursor: pointer';
    const allFor = (ids, label) => { const allOn = ids.length > 0 && ids.every((k) => S.chk.includes(k)); const some = !allOn && ids.some((k) => S.chk.includes(k)); return { cbCls: 'cb' + (S.chk.length ? ' on' : ''), allChecked: allOn ? 'true' : some ? 'mixed' : 'false', allTick: allOn ? '✓' : some ? '–' : '', allBox: boxSt(allOn, some), allAria: 'Select all in ' + label, selectAll: () => set({ chk: allOn ? S.chk.filter((k) => !ids.includes(k)) : [...new Set([...S.chk, ...ids])], topicMenu: false }) }; };
    const chev = (open) => 'display: inline-block; width: 14px; font-size: 18px; line-height: 1; transform: rotate(' + (open ? 90 : 0) + 'deg)';
    const blocks = [];
    const PER = 5;
    const pgSt = (off) => 'width: 26px; height: 26px; padding: 0; border-radius: 999px; border: 1.5px solid #A1A1AA; background: #FFFFFF; font-size: 15px; line-height: 1; cursor: ' + (off ? 'default; opacity: .35' : 'pointer');
    const PL = ord(items.filter((x) => x.pin && typeOk(x) && monOk(x)));
    if (PL.length) {
      const pages = Math.ceil(PL.length / PER); const pp = Math.min(Math.max(S.pp, 0), pages - 1); const a = pp * PER, b = Math.min(PL.length, a + PER);
      blocks.push({ ...allFor(PL.map((i) => i.id), 'Pinned'), key: 'pinned', isPin: true, title: 'Pinned', meta: '· ' + PL.length + ' to come back to', exp: S.po ? 'true' : 'false',
        headStyle: headBase + 'border-top: 0', chevStyle: chev(S.po), toggle: () => set({ po: !S.po }),
        rows: S.po ? PL.slice(a, b).map(row) : [], hasPager: S.po && pages > 1, prevOff: pp === 0 ? 'true' : 'false', nextOff: pp >= pages - 1 ? 'true' : 'false', prevSt: pgSt(pp === 0), nextSt: pgSt(pp >= pages - 1), pagerLabel: (a + 1) + '–' + b + ' of ' + PL.length,
        prev: () => set({ pp: Math.max(0, pp - 1) }), next: () => set({ pp: Math.min(pages - 1, pp + 1) }), hasMore: false });
    }
    if (S.F !== 'Pinned') {
      const filtering = S.view === 'topic' || S.F !== 'All' || S.MF !== 'All months' || S.types.length > 0;
      ord(MONTHS).forEach(([mo]) => {
        const all = ord(items.filter((x) => x.mo === mo && typeOk(x) && monOk(x))); if (!all.length) return;
        const L = all.filter((x) => !x.pin); const un = items.filter((x) => x.mo === mo && x.st === 'unread').length; const pn = all.length - L.length;
        const sig = [S.view, S.F, S.MF, S.types.join()].join('|');
        const tgS = S.tog && S.tog.sig === sig ? S.tog : {}; const open = tgS[mo] !== undefined ? tgS[mo] : (filtering || S.open[mo]); const n = S.show[mo] || 10;
        blocks.push({ ...allFor(L.map((i) => i.id), mo + ' 2026'), key: mo, isPin: false, title: mo + ' 2026', meta: '· ' + all.length + ' items' + (un ? ' · ' + un + ' new' : '') + (pn ? ' · ' + pn + ' pinned above' : ''), exp: open ? 'true' : 'false',
          headStyle: headBase + (blocks.length ? '' : 'border-top: 0'), chevStyle: chev(open), toggle: () => set({ tog: { ...tgS, sig, [mo]: !open } }),
          rows: open ? L.slice(0, n).map(row) : [], hasPager: false, hasMore: open && L.length > n, moreLabel: 'Load more · ' + (L.length - n) + ' left', more: () => set({ show: { ...S.show, [mo]: n + 10 } }) });
      });
    }
    const optStyle = (on) => 'display: flex; align-items: center; gap: 10px; min-height: 38px; padding: 0 10px; border: 0; border-radius: 10px; text-align: left; font-size: 14px; cursor: pointer; color: #18181B; ' + (on ? 'background: #E4E4E7; font-weight: 700' : 'background: #FFFFFF; font-weight: 500');
    const typeOpts = TYK.map((k) => { const on = S.types.includes(TY[k]); return { k, label: TY[k], icon: IC[k], checked: on ? 'true' : 'false', tick: on ? '✓' : '', style: optStyle(on), pick: () => set({ types: on ? S.types.filter((t) => t !== TY[k]) : [...S.types, TY[k]], pp: 0 }) }; });
    const monthOpts = ['All months', ...MONTHS.map((m) => m[0])].map((m) => ({ key: m, label: m === 'All months' ? m : m + ' 2026', checked: S.MF === m ? 'true' : 'false', tick: S.MF === m ? '✓' : '', style: optStyle(S.MF === m), pick: () => set({ MF: m, pp: 0, menu: null }) }));
    const activeChips = (S.F !== 'All' && S.F !== 'Unread' && S.F !== 'Not replied') ? [{ label: S.F, aria: 'Remove filter ' + S.F, remove: () => set({ F: 'All' }) }] : [];
    const tabSt = (on) => 'border: 0; background: transparent; padding: 10px 0 12px; margin-bottom: -1px; font-size: 16px; cursor: pointer; border-bottom: 2px solid ' + (on ? '#18181B; color: #18181B; font-weight: 700' : 'transparent; color: #71717A; font-weight: 500');
    const scopeIts = S.view === 'topic' ? items.filter((x) => x.top === S.curTopic) : items;
    const tabs = [['All', 'All'], ['Unread', 'Unread · ' + scopeIts.filter((x) => x.st === 'unread').length]].map(([k, l]) => { const on = k === 'All' ? (S.F !== 'Unread' && S.F !== 'Not replied') : S.F === k; return { key: k, label: l, sel: on ? 'true' : 'false', style: tabSt(on), pick: () => set({ F: k, pp: 0, menu: null }) }; });
    const tyN = items.filter((x) => !S.types.length || S.types.includes(TY[x.t])).length;
    const typeLabel = (!S.types.length ? 'All types' : S.types.length === 1 ? TYP[S.types[0]] : S.types.length + ' types') + ' (' + tyN + ')';
    const typeAria = 'Filter by type' + (S.types.length ? ' (' + S.types.length + ' on)' : '');
    const monthLabel = S.MF === 'All months' ? 'All months' : S.MF + ' 2026';
    const nSel = S.chk.length; const allPinned = nSel > 0 && S.chk.every((k) => (items.find((i) => i.id === k) || {}).pin); const selWord = nSel + (nSel === 1 ? ' item' : ' items');
    const addTo = (t, isNew) => {
      const ids = S.chk.slice();
      clearTimeout(this._flT); this._flT = setTimeout(() => this.setState({ flash: [] }), 4000);
      setTimeout(() => { try { const el = document.querySelector('.it2 .rw.fl'); if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ } }, 60);
      set({ flash: ids, items: upd(S.chk, (x) => ({ ...x, top: t })), topics: isNew ? [...S.topics, t] : S.topics, chk: [], topicMenu: false, bulkNew: '', toast: (isNew ? 'Topic "' + t + '" created. ' : '') + 'Added ' + selWord + ' to "' + t + '".' });
    };
    const topicOpts = S.topics.map((t) => ({ name: t, count: items.filter((x) => x.top === t).length + ' items', pick: () => addTo(t, false) }));
    const bulkBtns = [
      ...(S.view === 'topic' ? [['Remove from topic', () => set({ items: upd(S.chk, (y) => ({ ...y, top: '' })), chk: [], toast: 'Removed ' + selWord + ' from "' + S.curTopic + '". They’re now in No topic.' })]] : []),
      ['Export', () => set({ chk: [], toast: 'Exported ' + selWord + ' to Excel (.xlsx).' })]
    ].map(([label, go]) => ({ label, go }));
    const bulkPinPressed = allPinned ? 'true' : 'false', bulkPinLabel = allPinned ? 'Unpin selected' : 'Pin selected', bulkPinIcon = allPinned ? PIN_OFF : PIN;
    const bulkPin = () => set({ items: upd(S.chk, (x) => ({ ...x, pin: !allPinned })), chk: [], toast: (allPinned ? 'Unpinned ' : 'Pinned ') + selWord + '.' });
    const bulkNewTopic = () => { const v = (S.bulkNew || '').trim(); if (v) addTo(v, !S.topics.includes(v)); };
    const noMatch = blocks.every((b) => !b.rows.length) && !items.some((i) => typeOk(i) && monOk(i) && (S.F !== 'Pinned' || i.pin));

    // ---------- drawer ----------
    const x = items.find((i) => i.id === S.sel);
    const hasDrawer = !!(x && (S.view === 'inbox' || S.view === 'topic'));
    let d = {};
    if (hasDrawer) {
      d = { kicker: TY[x.t] + ' · ' + x.d, text: x.tx, topic: x.top || 'No topic', topicOpen: S.dTopic, topicExp: S.dTopic ? 'true' : 'false',
        toggleTopic: () => set({ dTopic: !S.dTopic }),
        topicOpts: ['', ...S.topics].map((t) => ({ key: t || '_none', name: t || 'No topic', sel: (x.top || '') === t ? 'true' : 'false', style: optStyle((x.top || '') === t), pick: () => set({ dTopic: false, items: upd([x.id], (y) => ({ ...y, top: t })), toast: t ? 'Moved to "' + t + '".' : 'Removed from its topic.' }) })),
        canReply: x.t === 'q' && x.st !== 'replied', isReplied: x.t === 'q' && x.st === 'replied', noReply: x.t !== 'q', reply: x.reply, replyDate: x.rdate,
        send: () => set({ items: upd([x.id], (y) => ({ ...y, st: 'replied', reply: S.reply.trim() || 'Thanks for asking. Here is our answer.', rdate: '3 Dec' })), reply: '', toast: 'Reply sent. The employee sees it in My voice.' }),
        pinIcon: x.pin ? PIN_OFF : PIN, pinLabel: x.pin ? 'Unpin' : 'Pin', pinPressed: x.pin ? 'true' : 'false',
        togglePin: () => set({ items: upd([x.id], (y) => ({ ...y, pin: !y.pin })) }) };
    }

    // ---------- topics ----------
    const cardMeta = (t) => { const its = items.filter((i) => i.top === t); const nw = its.filter((i) => i.st === 'unread').length; return its.length + ' items' + (nw ? ' · ' + nw + ' new' : ''); };
    const topicCards = S.topics.map((t) => ({ name: t, meta: cardMeta(t), hasMenu: true, renameAria: 'Rename ' + t, deleteAria: 'Delete ' + t,
      open: () => set({ view: 'topic', curTopic: t, cardMenu: null, F: 'All', types: [], MF: 'All months', chk: [], sel: null }),
      rename: () => set({ cardMenu: null, dlg: { kind: 'rename', name: t }, dlgVal: t }), del: () => set({ cardMenu: null, dlg: { kind: 'delete', name: t } }) }));
    topicCards.push({ name: 'No topic yet', meta: items.filter((i) => !i.top).length + ' items to sort', hasMenu: false, open: () => set({ view: 'inbox', F: 'No topic', types: [] }), rename: () => {}, del: () => {} });
    const ct = S.curTopic; const cIts = items.filter((i) => i.top === ct);
    const topicMeta = cIts.length + ' items · ' + cIts.filter((i) => i.st === 'unread').length + ' new';

    // ---------- dialogs ----------
    let dlg = {};
    const D = S.dlg;
    if (D) {
      if (D.kind === 'new') dlg = { title: 'New topic', hasInput: true, value: S.dlgVal, hasText: false, okLabel: 'Create topic', ok: () => { const v = S.dlgVal.trim(); if (!v) return; set({ topics: S.topics.includes(v) ? S.topics : [...S.topics, v], dlg: null, dlgVal: '', toast: 'Topic "' + v + '" created.' }); } };
      if (D.kind === 'rename') dlg = { title: 'Rename topic', hasInput: true, value: S.dlgVal, hasText: true, text: 'Items in this topic keep their place. Only the name changes.', okLabel: 'Save', ok: () => { const v = S.dlgVal.trim(); if (!v) return; set({ topics: S.topics.map((t) => t === D.name ? v : t), items: items.map((i) => i.top === D.name ? { ...i, top: v } : i), curTopic: S.curTopic === D.name ? v : S.curTopic, dlg: null, dlgVal: '', toast: 'Renamed to "' + v + '".' }); } };
      if (D.kind === 'delete') { const n = items.filter((i) => i.top === D.name).length; dlg = { title: 'Delete "' + D.name + '"?', hasInput: false, hasText: true, text: 'The ' + n + ' items in this topic go back to No topic. No feedback is deleted.', okLabel: 'Delete topic', ok: () => set({ topics: S.topics.filter((t) => t !== D.name), items: items.map((i) => i.top === D.name ? { ...i, top: '' } : i), view: 'topics', curTopic: null, dlg: null, toast: 'Topic deleted. Its items are in No topic.' }) }; }
    }

    const isInbox = S.view === 'inbox' || S.view === 'topic', isTopic = S.view === 'topic', notTopicPage = S.view !== 'topic';
    const svRole = S.role === 'head' ? 'head' : 'admin', svReset = String(S.svKey || 0);
    const mainStyle = (S.view === 'surveys' || S.view === 'reports') ? 'display: none' : 'flex: 1 1 0; min-width: 0; align-self: stretch; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 16px; padding: 24px 28px; box-sizing: border-box';
    const navToggleLabel = wide ? 'Collapse menu' : 'Expand menu';
    const navStyle = 'flex: 0 0 ' + (wide ? '240px' : '68px') + '; width: ' + (wide ? '240px' : '68px') + '; box-sizing: border-box; height: 100%; background: #FFFFFF; border-right: 1.5px solid #D4D4D8; padding: 20px 10px; display: flex; flex-direction: column; gap: 4px; transition: flex-basis .2s, width .2s';
    const navHeadStyle = 'display: flex; align-items: center; justify-content: ' + (wide ? 'space-between' : 'center') + '; gap: 6px; padding: 2px 0 10px';
    const outStyle = 'display: flex; align-items: center; gap: 12px; width: 100%; min-height: 44px; padding: 0 ' + (wide ? '12px' : '0') + '; justify-content: ' + (wide ? 'flex-start' : 'center') + '; border: 0; border-radius: 999px; background: transparent; font-size: 15px; font-weight: 600; color: #3F3F46; cursor: pointer';
    const iconBtn = 'width: 42px; height: 42px; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; border: 0; background: #FFFFFF; padding: 0; cursor: pointer; color: #18181B';
    const fselBtn = 'display: inline-flex; align-items: center; justify-content: space-between; gap: 12px; min-width: 150px; height: 36px; padding: 0 12px 0 14px; border-radius: 10px; border: 1px solid #D4D4D8; background: #FFFFFF; font-size: 14px; font-weight: 500; color: #18181B; cursor: pointer';
    const menuBox = 'position: absolute; right: 0; top: calc(100% + 6px); z-index: 12; background: #FFFFFF; border: 2px solid #18181B; border-radius: 14px; padding: 8px; display: flex; flex-direction: column; gap: 2px; box-sizing: border-box; ';
    const badgeWide = 'flex: none; min-width: 22px; height: 22px; padding: 0 7px; box-sizing: border-box; border-radius: 999px; background: #18181B; color: #FFFFFF; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center';
    const badgeDot = 'position: absolute; top: 4px; right: 6px; min-width: 18px; height: 18px; padding: 0 5px; box-sizing: border-box; border-radius: 999px; background: #18181B; color: #FFFFFF; font-size: 11px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; border: 2px solid #FFFFFF';
    const navInner = (n) => (
      <>
        {n.nav ? <NavIcon name={n.nav} /> : <Ico d={n.icon} style={{ flex: 'none' }} />}
        {wide && <span style={css('flex: 1 1 auto; min-width: 0; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis')}>{n.label}</span>}
        {n.wideBadge && <span style={css(badgeWide)}>{n.badge}</span>}
        {n.dotBadge && <span aria-hidden="true" style={css(badgeDot)}>{n.badge}</span>}
      </>
    );

    return (
      <div className="it2" style={css('position: relative; height: 100vh; min-height: 720px; overflow: hidden; background: #F4F4F5; font-family: Inter, system-ui, sans-serif; color: #18181B; display: flex; gap: 0; padding: 0; box-sizing: border-box; align-items: stretch')}>

        <nav aria-label="HR navigation" style={css(navStyle)}>
          <div style={css(navHeadStyle)}>
            {wide && <span style={css('padding-left: 8px')}><Logo height={26} /></span>}
            <button type="button" onClick={() => set({ navCol: !S.navCol })} aria-label={navToggleLabel} title={navToggleLabel} aria-expanded={wide ? 'true' : 'false'} style={css('width: 36px; height: 36px; flex: none; border-radius: 10px; border: 1.5px solid #D4D4D8; background: #FFFFFF; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; color: #18181B; padding: 0')}><NavToggleIcon /></button>
          </div>
          {nav.map((n) => n.isLink
            ? <a key={n.label} href={n.href} title={n.label} aria-label={n.label} style={css(n.style + '; text-decoration: none')}>{navInner(n)}</a>
            : <button key={n.label} type="button" onClick={n.go} title={n.label} aria-label={n.label} aria-current={n.current} style={css(n.style)}>{navInner(n)}</button>)}
          <div style={css('margin-top: auto; border-top: 1px solid #E4E4E7; padding-top: 8px')}><button type="button" title="Sign out" aria-label="Sign out" style={css(outStyle)}><NavIcon name="signout" />{wide && <span style={css('white-space: nowrap')}>Sign out</span>}</button></div>
        </nav>

        <main style={css(mainStyle)}>
          {/* ================= INBOX ================= */}
          {isInbox && (
            <>
              <div ref={(el) => { this._hd = el; }} style={css('position: sticky; top: -24px; z-index: 6; flex: none; display: flex; flex-direction: column; gap: 16px; margin: -24px -28px 0; padding: 24px 28px 0; background: #F4F4F5')}>
              {isTopic && (
                <>
                  <button type="button" onClick={() => set({ view: 'topics', curTopic: null, sel: null, chk: [] })} style={css('align-self: flex-start; border: 0; background: transparent; padding: 4px 0; font-size: 15px; font-weight: 600; cursor: pointer')}>← Topics</button>
                  <section style={css('padding: 4px 4px 4px; display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap')}>
                    <div style={css('display: flex; flex-direction: column; gap: 4px')}><h1 style={css('margin: 0; font-size: 28px')}>{ct || ''}</h1><span style={css('font-size: 14px; color: #3F3F46')}>{topicMeta}</span></div>
                    <div style={css('display: flex; gap: 8px; align-items: center')}>
                      {!proto && <a href="IT2-H16.dc.html" className="btn-o" style={css('min-height: 38px; padding: 0 16px; display: inline-flex; align-items: center; gap: 6px; border-radius: 999px; border: 1.5px solid #18181B; color: #18181B; text-decoration: none; font-size: 14px; font-weight: 700')}>+ Create action</a>}
                      <button type="button" className="icb" onClick={() => set({ dlg: { kind: 'rename', name: ct }, dlgVal: ct })} aria-label="Rename topic" title="Rename topic" style={css(iconBtn)}><Ico d={PENCIL} size={18} /></button>
                      <button type="button" className="icb" onClick={() => set({ dlg: { kind: 'delete', name: ct } })} aria-label="Delete topic" title="Delete topic" style={css(iconBtn)}><Ico d={TRASH} size={18} /></button>
                    </div>
                  </section>
                </>
              )}
              {notTopicPage && (
                <section style={css('padding: 8px 4px 4px; display: flex; justify-content: space-between; align-items: center; gap: 16px')}>
                  <div style={css('display: flex; flex-direction: column; gap: 4px')}><h1 style={css('margin: 0; font-size: 28px')}>Feedback</h1></div>
                </section>
              )}

              <div style={css('display: flex; align-items: flex-end; gap: 16px; border-bottom: 1px solid #E4E4E7; padding: 0 4px')}>
                <div role="tablist" aria-label="Show" style={css('display: flex; gap: 28px')}>
                  {tabs.map((tb) => <button key={tb.key} type="button" role="tab" className="ftab" aria-selected={tb.sel} onClick={tb.pick} style={css(tb.style)}>{tb.label}</button>)}
                </div>
                {activeChips.map((ac) => <button key={ac.label} type="button" onClick={ac.remove} aria-label={ac.aria} style={css('align-self: center; display: inline-flex; align-items: center; gap: 8px; min-height: 30px; padding: 0 10px 0 14px; border-radius: 999px; border: 1.5px solid #18181B; background: #FFFFFF; font-size: 13px; font-weight: 600; cursor: pointer')}>{ac.label}<span aria-hidden="true">×</span></button>)}
                <div style={css('margin-left: auto; display: flex; gap: 8px; padding-bottom: 10px')}>
                  <div style={css('position: relative')}>
                    <button type="button" className="fsel" onClick={() => set({ menu: S.menu === 'type' ? null : 'type' })} aria-label={typeAria} aria-expanded={S.menu === 'type' ? 'true' : 'false'} style={css(fselBtn + '; min-width: 220px')}><span>{typeLabel}</span><Ico d={CHEVRON} size={16} sw={2} /></button>
                    {S.menu === 'type' && (
                      <div role="group" aria-label="Type" style={css(menuBox + 'width: 260px')}>
                        <strong style={css('font-size: 13px; padding: 4px 8px')}>Type</strong>
                        {typeOpts.map((tp) => <button key={tp.k} type="button" role="menuitemcheckbox" aria-checked={tp.checked} onClick={tp.pick} style={css(tp.style)}><Ico d={tp.icon} size={18} style={{ flex: 'none' }} /><span style={css('flex: 1')}>{tp.label}</span><span aria-hidden="true">{tp.tick}</span></button>)}
                      </div>
                    )}
                  </div>
                  <div style={css('position: relative')}>
                    <button type="button" className="fsel" onClick={() => set({ menu: S.menu === 'month' ? null : 'month' })} aria-expanded={S.menu === 'month' ? 'true' : 'false'} style={css(fselBtn)}><span>{monthLabel}</span><Ico d={CHEVRON} size={16} sw={2} /></button>
                    {S.menu === 'month' && (
                      <div role="menu" aria-label="Month" style={css(menuBox + 'width: 200px')}>
                        {monthOpts.map((mo) => <button key={mo.key} type="button" role="menuitemradio" aria-checked={mo.checked} onClick={mo.pick} style={css(mo.style)}><span style={css('flex: 1')}>{mo.label}</span><span aria-hidden="true">{mo.tick}</span></button>)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              </div>

              {nSel > 0 && (
                <div style={css('position: relative; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 10px 14px; border-radius: 16px; background: #18181B; color: #FFFFFF')}>
                  <strong style={css('font-size: 14px; padding-right: 6px')}>{selWord}</strong>
                  <button type="button" onClick={() => set({ topicMenu: !S.topicMenu })} style={css('min-height: 34px; padding: 0 14px; border-radius: 999px; border: 1.5px solid #FFFFFF; background: #FFFFFF; color: #18181B; font-size: 13px; font-weight: 700; cursor: pointer')}>Add to topic ▾</button>
                  {bulkBtns.map((b) => <button key={b.label} type="button" onClick={b.go} style={css('min-height: 34px; padding: 0 14px; border-radius: 999px; border: 1.5px solid #71717A; background: transparent; color: #FFFFFF; font-size: 13px; font-weight: 600; cursor: pointer')}>{b.label}</button>)}
                  <button type="button" className="bpin" onClick={bulkPin} aria-pressed={bulkPinPressed} aria-label={bulkPinLabel} title={bulkPinLabel} style={css('margin-left: auto; width: 34px; height: 34px; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; border: 1.5px solid #71717A; background: transparent; padding: 0; cursor: pointer')}><Ico d={bulkPinIcon} size={16} stroke="#FFFFFF" /></button>
                  <button type="button" onClick={() => set({ chk: [], topicMenu: false })} style={css('min-height: 34px; padding: 0 14px; border-radius: 999px; border: 0; background: transparent; color: #FFFFFF; font-size: 13px; font-weight: 600; text-decoration: underline; cursor: pointer')}>Clear</button>
                  {S.topicMenu && (
                    <div role="dialog" aria-label="Add to topic" style={css('position: absolute; left: 120px; top: calc(100% + 8px); z-index: 12; width: 320px; background: #FFFFFF; color: #18181B; border: 2px solid #18181B; border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 6px; box-sizing: border-box')}>
                      <strong style={css('font-size: 15px')}>Add {selWord} to a topic</strong>
                      {topicOpts.map((to) => <button key={to.name} type="button" onClick={to.pick} style={css('display: flex; justify-content: space-between; align-items: center; min-height: 40px; padding: 0 12px; border-radius: 999px; border: 1.5px solid #E4E4E7; background: #FFFFFF; font-size: 14px; font-weight: 600; cursor: pointer; text-align: left')}><span>{to.name}</span><span style={css('font-size: 12px; font-weight: 500; color: #52525B')}>{to.count}</span></button>)}
                      <div style={css('display: flex; gap: 6px; margin-top: 4px')}>
                        <input type="text" aria-label="New topic name" placeholder="New topic name" onChange={(e) => this.setState({ bulkNew: e.target.value })} style={css('flex: 1; min-width: 0; font: inherit; font-size: 14px; min-height: 40px; padding: 0 14px; border: 1.5px solid #A1A1AA; border-radius: 999px; box-sizing: border-box')} />
                        <button type="button" onClick={bulkNewTopic} style={css('min-height: 40px; padding: 0 14px; border-radius: 999px; border: 0; background: #18181B; color: #FFFFFF; font-size: 13px; font-weight: 700; cursor: pointer')}>Create</button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div style={css('position: relative; flex: none; display: flex; flex-direction: column')}>
                <section aria-label="Feedback list" style={css('flex: none; background: #FFFFFF; border: 2px solid #D4D4D8; border-radius: 20px')}>
                  <div role="row" style={css('position: sticky; top: ' + hdH + 'px; z-index: 3; border-radius: 18px 18px 0 0; display: flex; align-items: center; gap: 12px; height: 38px; padding: 0 16px 0 94px; background: #FAFAFA; border-bottom: 1px solid #D4D4D8; font-size: 13px; color: #3F3F46; box-sizing: border-box')}>
                    <span role="columnheader" style={css('flex: 1; min-width: 0; border-right: 1px solid #E4E4E7')}>Feedback</span>
                    {notTopicPage && <span role="columnheader" style={css('width: 180px; flex: none; padding-left: 0; border-right: 1px solid #E4E4E7')}>Topic</span>}
                    <span aria-hidden="true" style={css('width: 36px; flex: none')}></span>
                  </div>
                  {blocks.map((bk) => (
                    <React.Fragment key={bk.key}>
                      <div className="hd" style={css(bk.headStyle)}>
                        <button type="button" className={bk.cbCls} role="checkbox" aria-checked={bk.allChecked} aria-label={bk.allAria} title="Select all" onClick={bk.selectAll} style={css(bk.allBox)}>{bk.allTick}</button>
                        <button type="button" onClick={bk.toggle} aria-expanded={bk.exp} style={css('flex: 1; display: flex; align-items: center; gap: 10px; border: 0; background: transparent; padding: 0; text-align: left; cursor: pointer; color: #18181B; font: inherit')}>
                          <span aria-hidden="true" style={css(bk.chevStyle)}>›</span>
                          {bk.isPin && <svg width="16" height="16" viewBox="0 0 24 24" style={{ fill: "var(--primary)", stroke: "var(--primary-edge)" }} strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d={PIN}></path></svg>}
                          <strong style={css('font-size: 14px; font-weight: 800')}>{bk.title}</strong><span style={css('font-size: 12px; color: #3F3F46')}>{bk.meta}</span>
                        </button>
                        {bk.hasPager && <span style={css('display: flex; align-items: center; gap: 6px; flex: none')}><span style={css('font-size: 12px; color: #3F3F46')}>{bk.pagerLabel}</span><button type="button" onClick={bk.prev} aria-label="Previous pinned" aria-disabled={bk.prevOff} style={css(bk.prevSt)}>‹</button><button type="button" onClick={bk.next} aria-label="Next pinned" aria-disabled={bk.nextOff} style={css(bk.nextSt)}>›</button></span>}
                      </div>
                      {bk.rows.map((r) => (
                        <div key={r.id} className={r.cls} style={css(r.style)}>
                          <button type="button" className={r.cbCls} role="checkbox" aria-checked={r.checked} aria-label={r.selAria} onClick={r.toggleSel} style={css(r.boxStyle)}>{r.tick}</button>
                          <span aria-hidden="true" style={css(r.dot)}></span>{r.isNew && <span style={css('position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)')}>Unread</span>}
                          <Ico d={r.icon} stroke="#52525B" style={{ flex: 'none' }} />
                          <button type="button" onClick={r.open} style={css('flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; border: 0; background: transparent; padding: 0; text-align: left; cursor: pointer; color: #18181B')}><span style={css(r.textStyle)}>{r.text}</span><span style={css('font-size: 13px; color: #52525B')}>{r.sub}</span></button>
                          {r.showTopic && <span style={css('width: 180px; flex: none; display: flex')}>{r.hasTopic && <span style={css(r.tagStyle)}>{r.topic}</span>}</span>}
                          <button type="button" className="pinb" title={r.pinAria} onClick={r.togglePin} aria-label={r.pinAria} aria-pressed={r.pinPressed} style={css('width: 36px; height: 36px; flex: none; border-radius: 999px; border: 0; background: transparent; display: inline-flex; align-items: center; justify-content: center; cursor: pointer')}><svg width="18" height="18" viewBox="0 0 24 24" fill={r.pinFill} stroke={r.pinStroke} strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d={PIN}></path></svg></button>
                        </div>
                      ))}
                      {bk.hasMore && <div style={css('display: flex; justify-content: center; padding: 12px; border-top: 1px solid #E4E4E7')}><button type="button" onClick={bk.more} style={css('min-height: 38px; padding: 0 18px; border-radius: 999px; border: 1.5px solid #A1A1AA; background: #FFFFFF; font-size: 14px; font-weight: 600; cursor: pointer')}>{bk.moreLabel}</button></div>}
                    </React.Fragment>
                  ))}
                  {noMatch && <div style={css('padding: 40px 24px; text-align: center; color: #52525B')}>Nothing matches these filters.</div>}
                </section>

                {/* ================= DRAWER ================= */}
                {hasDrawer && (
                  <aside key={x.id} className="dr" aria-label="Feedback item" style={css('position: fixed; top: 16px; right: 16px; bottom: 16px; width: 420px; z-index: 20; background: #FFFFFF; border: 2px solid #D4D4D8; border-radius: 18px; box-shadow: -12px 0 28px rgba(0,0,0,.08); padding: 22px 24px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; overflow: auto')}>
                    <div style={css('display: flex; justify-content: space-between; align-items: center; gap: 8px')}>
                      <span style={css('font-size: 13px; font-weight: 600; color: #52525B')}>{d.kicker}</span>
                      <span style={css('display: flex; gap: 6px')}>
                        <button type="button" className="pinb" onClick={d.togglePin} aria-pressed={d.pinPressed} aria-label={d.pinLabel} title={d.pinLabel} style={css('width: 36px; height: 36px; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; border: 1.5px solid #D4D4D8; background: #FFFFFF; padding: 0; cursor: pointer')}><Ico d={d.pinIcon} size={16} stroke="#18181B" /></button>
                        <button type="button" onClick={() => set({ sel: null })} aria-label="Close" style={css('width: 36px; height: 36px; border-radius: 999px; border: 1.5px solid #D4D4D8; background: #FFFFFF; font-size: 16px; cursor: pointer')}>✕</button>
                      </span>
                    </div>
                    <h2 style={css('margin: 0; font-size: 21px; line-height: 1.35')}>{d.text}</h2>
                    <div style={css('display: flex; flex-direction: column; gap: 6px; position: relative')}>
                      <span style={css('font-size: 13px; font-weight: 700')}>Topic</span>
                      <button type="button" onClick={d.toggleTopic} aria-expanded={d.topicExp} style={css('display: flex; justify-content: space-between; align-items: center; min-height: 42px; padding: 0 16px; border-radius: 999px; border: 1.5px solid #A1A1AA; background: #FFFFFF; font-size: 14px; font-weight: 600; cursor: pointer')}>{d.topic} <span aria-hidden="true">▾</span></button>
                      {d.topicOpen && (
                        <div role="listbox" style={css('position: absolute; left: 0; right: 0; top: calc(100% + 6px); z-index: 4; background: #FFFFFF; border: 2px solid #18181B; border-radius: 14px; padding: 6px; display: flex; flex-direction: column; gap: 2px')}>
                          {d.topicOpts.map((o) => <button key={o.key} type="button" role="option" aria-selected={o.sel} onClick={o.pick} style={css(o.style)}>{o.name}</button>)}
                        </div>
                      )}
                    </div>
                    {d.canReply && (
                      <div style={css('display: flex; flex-direction: column; gap: 8px')}>
                        <label htmlFor="it2rp" style={css('font-size: 13px; font-weight: 700')}>Your reply</label>
                        <textarea id="it2rp" placeholder="Write your reply" onChange={(e) => this.setState({ reply: e.target.value })} style={css('font: inherit; font-size: 15px; min-height: 130px; padding: 14px 16px; border: 1.5px solid #A1A1AA; border-radius: 16px; resize: vertical; box-sizing: border-box')}></textarea>
                        <span style={css('font-size: 13px; color: #52525B')}>One reply per question. It goes only to the person who asked. No back and forth.</span>
                        <button type="button" onClick={d.send} style={css('align-self: flex-start; min-height: 44px; padding: 0 22px; border-radius: 999px; border: 0; background: #18181B; color: #FFFFFF; font-weight: 700; cursor: pointer')}>Send reply</button>
                      </div>
                    )}
                    {d.isReplied && (
                      <div style={css('display: flex; flex-direction: column; gap: 8px')}><span style={css('font-size: 13px; font-weight: 700')}>Your reply · {d.replyDate}</span><p style={css('margin: 0; background: #F4F4F5; border-radius: 16px; padding: 14px 16px; font-size: 15px; line-height: 1.55')}>{d.reply}</p><span style={css('font-size: 13px; color: #52525B')}>Replied. The question is closed, so no more replies.</span></div>
                    )}
                    {d.noReply && (
                      <div style={css('background: #F4F4F5; border-radius: 16px; padding: 14px 16px; font-size: 14px; line-height: 1.55; color: #3F3F46')}>No reply for ideas, suggestions, comments or concerns. When you open an item, the sender sees <b>Seen by HR</b>.</div>
                    )}
                  </aside>
                )}
              </div>
            </>
          )}

          {/* ================= TOPICS ================= */}
          {S.view === 'topics' && (
            <>
              <section style={css('padding: 8px 4px 4px; display: flex; justify-content: space-between; align-items: center; gap: 16px')}>
                <div style={css('display: flex; flex-direction: column; gap: 4px')}><h1 style={css('margin: 0; font-size: 28px')}>Topics</h1><span style={css('font-size: 14px; color: #3F3F46')}>Sort feedback into topics to see what people talk about most.</span></div>
              </section>
              <div style={css('display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px')}>
                {topicCards.map((tc) => (
                  <div key={tc.name} style={css('position: relative; background: #FFFFFF; border: 2px solid #D4D4D8; border-radius: 20px; padding: 18px 20px; display: flex; flex-direction: column; gap: 6px; min-height: 104px; box-sizing: border-box')}>
                    <div style={css('display: flex; justify-content: space-between; align-items: flex-start; gap: 8px')}>
                      <button type="button" onClick={tc.open} style={css('border: 0; background: transparent; padding: 0; text-align: left; font-size: 18px; font-weight: 700; color: #18181B; cursor: pointer; text-decoration: underline; text-underline-offset: 4px; text-decoration-color: #D4D4D8')}>{tc.name}</button>
                      {tc.hasMenu && (
                        <span style={css('display: flex; gap: 0; flex: none; margin: -4px -6px 0 0')}>
                          <button type="button" className="icb" onClick={tc.rename} aria-label={tc.renameAria} title="Rename topic" style={css('width: 28px; height: 28px; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; border: 0; background: #FFFFFF; padding: 0; cursor: pointer; color: #18181B')}><Ico d={PENCIL} size={16} /></button>
                          <button type="button" className="icb" onClick={tc.del} aria-label={tc.deleteAria} title="Delete topic" style={css('width: 28px; height: 28px; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; border: 0; background: #FFFFFF; padding: 0; cursor: pointer; color: #18181B')}><Ico d={TRASH} size={16} /></button>
                        </span>
                      )}
                    </div>
                    <span style={css('font-size: 13px; color: #52525B')}>{tc.meta}</span>
                  </div>
                ))}
              </div>
              <p style={css('margin: 0; font-size: 13px; color: #52525B')}>Deleting a topic never deletes feedback. Its items go back to No topic.</p>
            </>
          )}
        </main>

        {S.view === 'reports' && <div key="sv-reports" style={css('flex: 1 1 0; min-width: 0; align-self: stretch; position: relative; min-height: 0; overflow: hidden')}><HRSurveys bare start="reports" role={svRole} reset={svReset} /></div>}
        {S.view === 'surveys' && <div key="sv-list" style={css('flex: 1 1 0; min-width: 0; align-self: stretch; position: relative; min-height: 0; overflow: hidden')}><HRSurveys bare start="list" role={svRole} reset={svReset} /></div>}

        {/* ================= DIALOGS ================= */}
        {!!D && (
          <div style={css('position: absolute; inset: 0; z-index: 30; background: rgba(24,24,27,.4); display: flex; align-items: flex-start; justify-content: center; padding-top: 200px')}>
            <div role="dialog" aria-modal="true" aria-labelledby="it2dt" style={css('width: 440px; background: #FFFFFF; border-radius: 24px; padding: 24px; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 16px 40px rgba(0,0,0,.2)')}>
              <h2 id="it2dt" style={css('margin: 0; font-size: 22px')}>{dlg.title}</h2>
              {dlg.hasInput && <input type="text" aria-label="Topic name" value={dlg.value} placeholder="e.g. Pay and benefits" onChange={(e) => this.setState({ dlgVal: e.target.value })} style={css('font: inherit; font-size: 15px; min-height: 46px; padding: 0 18px; border: 1.5px solid #A1A1AA; border-radius: 999px; box-sizing: border-box')} />}
              {dlg.hasText && <p style={css('margin: 0; font-size: 15px; line-height: 1.55; color: #3F3F46')}>{dlg.text}</p>}
              <div style={css('display: flex; justify-content: flex-end; gap: 8px; margin-top: 4px')}><button type="button" onClick={() => set({ dlg: null, dlgVal: '' })} style={css('min-height: 44px; padding: 0 20px; border-radius: 999px; border: 1.5px solid #A1A1AA; background: #FFFFFF; font-weight: 600; cursor: pointer')}>Cancel</button><button type="button" onClick={dlg.ok} style={css('min-height: 44px; padding: 0 20px; border-radius: 999px; border: 0; background: #18181B; color: #FFFFFF; font-weight: 700; cursor: pointer')}>{dlg.okLabel}</button></div>
            </div>
          </div>
        )}

        <div role="group" aria-label="Prototype state (not part of the design)" style={css('position: fixed; bottom: 16px; right: 16px; z-index: 8; white-space: nowrap; display: flex; align-items: center; gap: 4px; padding: 6px 10px; border: 1px dashed #A9C5EC; border-radius: 10px; background: #F8FBFF; color: #1F5FAE; font-size: 11px')}>
          <span style={css('font-weight: 700; letter-spacing: 0.06em; margin-right: 8px')}>PROTOTYPE STATE</span><span style={css('margin-right: 2px')}>Signed in as</span>
          {roleOpts.map((o) => <button key={o.label} type="button" onClick={o.pick} aria-pressed={o.pressed} style={css(o.style)}>{o.label}</button>)}
        </div>
        {!!S.toast && (
          <div role="status" style={css('position: absolute; left: 50%; top: 20px; transform: translateX(-50%); z-index: 40; display: flex; align-items: center; gap: 12px; background: #18181B; color: #FFFFFF; border-radius: 999px; padding: 10px 10px 10px 20px; font-size: 14px; font-weight: 600')}><span>{S.toast}</span><button type="button" onClick={() => set({ toast: '' })} aria-label="Dismiss" style={css('width: 28px; height: 28px; border-radius: 999px; border: 0; background: transparent; color: #FFFFFF; cursor: pointer')}>✕</button></div>
        )}
      </div>
    );
  }
}
