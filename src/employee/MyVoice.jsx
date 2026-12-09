import React from 'react';
import { css, sx } from '../lib/css.js';
import Ico, { Lock } from '../lib/Ico.jsx';

// IT2-E-MyVoice: the employee's own feedback list.
const TI = { q: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01', i: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z', c: 'M4 5h16v11H8l-4 4z' };
const TL = { q: 'Question', i: 'Idea or suggestion', c: 'Comment or concern' };
function items0() {
  return [
    { id: 'q1', t: 'q', d: '1 Dec', title: 'When do salary reviews happen this year?', st: 'replied', neu: true, reply: 'Salary reviews take place in March, as every year. Your lead will set up a prep meeting in February.', rdate: '3 Dec' },
    { id: 'q2', t: 'q', d: '28 Nov', title: 'Will the hybrid policy change next year?', st: 'seen', seen: '30 Nov' },
    { id: 'i1', t: 'i', d: '13 Nov', title: 'Could we have a quiet room for focus work?', st: 'seen', seen: '15 Nov' },
    { id: 'c1', t: 'c', d: '10 Nov', title: 'Weekend releases keep happening without notice.', st: 'sent' },
    { id: 'q3', t: 'q', d: '2 Oct', title: 'Can I carry over unused leave?', st: 'replied', reply: 'Yes, up to 5 days into the next year. Plan them with your lead.', rdate: '6 Oct' },
    { id: 'i2', t: 'i', d: '24 Sep', title: 'Monthly tech talks open to all teams.', st: 'seen', seen: '26 Sep' }
  ];
}
const PRE = { list: null, replied: 'q1', waiting: 'q2', idea: 'i1' };

function SeenTicks() {
  return <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="#53BDEB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' }}><path d="M1 7.5l3.5 3.5L11 3.5"></path><path d="M8 10l1 1 7.5-7.5"></path></svg>;
}
function SentTick() {
  return <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#8696A0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' }}><path d="M2 7.5l3.5 3.5L12.5 3.5"></path></svg>;
}

export default class MyVoice extends React.Component {
  constructor(props) {
    super(props);
    const st = props.start || 'list';
    let its = (props.extra || []).concat(items0());
    const sel = PRE[st] || null;
    if (sel) its = its.map((x) => x.id === sel ? Object.assign({}, x, { neu: false }) : x);
    this.state = { items: its, F: 'All', sel, empty: st === 'empty' };
  }
  render() {
    const s = this.state;
    const hasGo = typeof this.props.onGo === 'function';
    const unread = s.empty ? 0 : s.items.filter((x) => x.neu).length;
    const chipStyle = (on) => 'min-height: 32px; min-width: 96px; padding: 0 16px; border: 0; border-radius: 999px; font-size: 14px; cursor: pointer; ' + (on ? 'background: #18181B; color: #FFFFFF; font-weight: 700' : 'background: transparent; color: #3F3F46; font-weight: 600');
    const L = s.items.filter((x) => s.F !== 'Unread' || x.neu);
    const rows = L.map((x, k) => {
      const on = s.sel === x.id, u = !!x.neu;
      return { id: x.id, dot: 'width: 8px; height: 8px; flex: none; margin: 0 -4px 0 -2px; border-radius: 999px; background: ' + (u ? '#18181B' : 'transparent'), icon: TI[x.t], title: x.title, type: TL[x.t] + ' · Sent ' + x.d, isSent: x.st === 'sent', isSeen: x.st === 'seen' || x.st === 'waiting',
        style: 'width: 100%; display: flex; align-items: center; gap: 12px; padding: 14px 18px; border: 0; border-top: ' + (k ? '1px solid #E4E4E7' : '0') + '; cursor: pointer; color: #18181B; font: inherit; box-sizing: border-box; background: ' + (on ? '#E4E4E7' : u ? '#F4F4F5' : '#FFFFFF'),
        textStyle: 'font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: ' + (u ? '700' : '500'),
        indStyle: 'width: 36px; flex: none; display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 13px; white-space: nowrap; ' + (u ? 'font-weight: 700; color: #18181B' : 'font-weight: 500; color: #52525B'),
        aria: (u ? 'New reply. ' : '') + 'Open: ' + x.title + (x.st === 'replied' ? ', replied by HR' : x.st === 'sent' ? ', sent' : ', seen by HR'),
        open: () => this.setState({ sel: x.id, items: this.state.items.map((y) => y.id === x.id ? Object.assign({}, y, { neu: false }) : y) }) };
    });
    const x = s.items.filter((i) => i.id === s.sel)[0];
    let d = {};
    if (x) d = { kicker: TL[x.t] + ' · sent ' + x.d, title: x.title, isReplied: x.st === 'replied', isFeedback: x.st !== 'replied', isQ: x.t === 'q', reply: x.reply || '', rdate: x.rdate || '', isSeen: x.st === 'seen', isSent: x.st === 'sent', seen: x.st === 'seen' ? 'Seen · ' + x.seen : 'Sent' };
    const seg = (on) => 'min-height: 30px; padding: 0 10px; border-radius: 8px; font-size: 12px; cursor: pointer; ' + (on ? 'border: 0; background: #18181B; color: #FFFFFF; font-weight: 700' : 'border: 1.5px solid #D4D4D8; background: #FFFFFF; color: #18181B; font-weight: 500');
    const goShare = (e) => { if (!hasGo) return; if (e && e.preventDefault) e.preventDefault(); this.props.onGo('share'); };
    const chips = ['All', 'Unread'].map((c) => ({ key: c, label: c === 'Unread' ? 'Unread · ' + unread : c, pressed: s.F === c ? 'true' : 'false', style: chipStyle(s.F === c), pick: () => this.setState({ F: c, sel: null }) }));
    const states = [['With items', false], ['Empty', true]].map((o) => ({ label: o[0], pressed: s.empty === o[1] ? 'true' : 'false', style: seg(s.empty === o[1]), pick: () => this.setState({ empty: o[1], sel: null }) }));
    const closeDrawer = () => this.setState({ sel: null });
    return (
      <div className="it2e ev" style={css('position: relative; height: 100vh; min-height: 720px; overflow: hidden; background: #F4F4F5; font-family: Inter, system-ui, sans-serif; color: #18181B; display: flex; align-items: stretch')}>
        <main style={css('flex: 1 1 0; min-width: 0; align-self: stretch; min-height: 0; display: flex; flex-direction: column; gap: 16px; padding: 24px 28px; box-sizing: border-box')}>

          <section style={css('display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 6px 2px 0')}>
            <div style={css('display: flex; flex-direction: column; gap: 4px')}><h1 style={css('margin: 0; font-size: 30px; letter-spacing: -0.01em')}>My voice</h1><span style={css('display: flex; align-items: center; gap: 6px; font-size: 15px; color: #3F3F46')}><Lock />Only you can see this list</span></div>
          </section>

          {!s.empty && (
            <>
              <div style={css('display: flex; align-items: center; gap: 12px')}>
                <div role="group" aria-label="Show" style={css('display: inline-flex; gap: 2px; padding: 3px; border: 1.5px solid #D4D4D8; border-radius: 999px; background: #F4F4F5')}>
                  {chips.map((c) => <button key={c.key} type="button" onClick={c.pick} aria-pressed={c.pressed} {...sx(c.style)}>{c.label}</button>)}
                </div>
                <a href="#" onClick={goShare} {...sx('margin-left: auto; min-height: 40px; padding: 0 18px; display: inline-flex; align-items: center; gap: 8px; border-radius: 999px; background: #18181B; color: #FFFFFF; text-decoration: none; font-size: 14px; font-weight: 700')}><Ico d="M12 5v14M5 12h14" size={16} sw={2} />Share feedback</a>
              </div>

              <div style={css('position: relative; flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column')}>
                <section aria-label="Your feedback" style={css('flex: 1 1 auto; min-height: 0; overflow-y: auto; overflow-x: hidden; background: #FFFFFF; border: 2px solid #D4D4D8; border-radius: 20px')}>
                  {rows.map((r) => (
                    <button key={r.id} type="button" className="mvr" onClick={r.open} aria-label={r.aria} {...sx(r.style)}>
                      <span aria-hidden="true" style={css(r.dot)}></span>
                      <Ico d={r.icon} stroke="#52525B" style={{ flex: 'none' }} />
                      <span style={css('flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; text-align: left')}><span style={css(r.textStyle)}>{r.title}</span><span style={css('font-size: 13px; color: #52525B')}>{r.type}</span></span>
                      <span style={css(r.indStyle)}>{r.isSeen && <SeenTicks />}{r.isSent && <SentTick />}</span>
                    </button>
                  ))}
                  {!rows.length && <div style={css('padding: 40px 24px; text-align: center; color: #52525B')}>Nothing here for this filter.</div>}
                </section>

                {!!x && (
                  <aside className="dr" aria-label="Your feedback item" style={css('position: absolute; top: 2px; right: 2px; bottom: 2px; width: 420px; z-index: 5; background: #FFFFFF; border-left: 2px solid #D4D4D8; border-radius: 0 18px 18px 0; box-shadow: -12px 0 28px rgba(0,0,0,.08); padding: 22px 24px; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; overflow: auto')}>
                    <div style={css('display: flex; justify-content: space-between; align-items: center; gap: 8px')}><span style={css('font-size: 13px; font-weight: 600; color: #52525B')}>{d.kicker}</span><button type="button" onClick={closeDrawer} aria-label="Close" {...sx('width: 36px; height: 36px; border-radius: 999px; border: 1.5px solid #D4D4D8; background: #FFFFFF; font-size: 16px; cursor: pointer')}>✕</button></div>
                    <h2 style={css('margin: 0; font-size: 21px; line-height: 1.35')}>{d.title}</h2>
                    {d.isReplied && (
                      <div style={css('display: flex; flex-direction: column; gap: 8px')}>
                        <span style={css('font-size: 13px; font-weight: 700')}>Reply from HR · {d.rdate}</span>
                        <p style={css('margin: 0; background: #F4F4F5; border-radius: 16px; padding: 14px 16px; font-size: 15px; line-height: 1.55')}>{d.reply}</p>
                        <span style={css('font-size: 13px; color: #52525B')}>This is HR’s only reply to this question. Want to follow up? Ask a new question.</span>
                        <a href="#" onClick={goShare} {...sx('align-self: flex-start; min-height: 40px; padding: 0 18px; display: inline-flex; align-items: center; border-radius: 999px; border: 2px solid #18181B; color: #18181B; text-decoration: none; font-size: 14px; font-weight: 700')}>Ask a new question</a>
                      </div>
                    )}
                    {d.isFeedback && (
                      <div style={css('display: flex; flex-direction: column; gap: 10px')}>
                        <span style={css('display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 600; color: #3F3F46')}>{d.isSeen && <SeenTicks />}{d.isSent && <SentTick />}{d.seen}</span>
                        {d.isQ && <span style={css('font-size: 13px; color: #52525B; line-height: 1.5')}>HR replies only once. If a reply comes, it shows up here.</span>}
                      </div>
                    )}
                  </aside>
                )}
              </div>
            </>
          )}

          {s.empty && (
            <section style={css('margin-top: 12px; border: 2px dashed #D4D4D8; border-radius: 24px; padding: 48px 32px; display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center; background: #FFFFFF')}>
              <div aria-hidden="true" style={css('width: 110px; height: 110px; border-radius: 999px; border: 2px dashed #A1A1AA; background: #F4F4F5; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 12px; font-weight: 600; color: #52525B; line-height: 1.3; padding: 8px; box-sizing: border-box')}>Mascot will be here</div>
              <h2 style={css('margin: 0; font-size: 24px')}>Nothing here yet</h2>
              <p style={css('margin: 0; max-width: 440px; color: #3F3F46; line-height: 1.55')}>Questions, ideas and concerns you share show up here. Only you can see them.</p>
              <a href="#" onClick={goShare} {...sx('margin-top: 6px; min-height: 48px; padding: 0 26px; display: inline-flex; align-items: center; border-radius: 999px; background: #18181B; color: #FFFFFF; text-decoration: none; font-size: 15px; font-weight: 700')}>Share your first feedback</a>
            </section>
          )}

          <div role="group" aria-label="Prototype state (not part of the design)" style={css('position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%); z-index: 8; display: flex; align-items: center; gap: 6px; padding: 6px; border: 1.5px dashed #71717A; border-radius: 12px; background: #FFFFFF')}>
            <span style={css('font-size: 12px; font-weight: 700; color: #52525B; padding: 0 6px')}>Prototype state</span>
            {states.map((o) => <button key={o.label} type="button" onClick={o.pick} aria-pressed={o.pressed} {...sx(o.style)}>{o.label}</button>)}
          </div>
        </main>
      </div>
    );
  }
}
