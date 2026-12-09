import React from 'react';
import { css, sx } from '../lib/css.js';
import Ico from '../lib/Ico.jsx';

// IT2-E-Share: Share feedback.
const T = {
  q: { label: 'Question', icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01', guide: 'HR replies once, privately. You’ll find the answer in My voice.', ph: 'What would you like to ask HR?', sent: 'HR sees your question, never your name. Their reply will appear in My voice.' },
  i: { label: 'Idea or suggestion', icon: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z', guide: 'No individual reply. HR reads every idea and shares what they act on.', ph: 'What could make work better?', sent: 'HR sees your idea, never your name. You’ll see “Seen by HR” in My voice.' },
  c: { label: 'Comment or concern', icon: 'M4 5h16v11H8l-4 4z', guide: 'No individual reply. HR reads it and may raise it at the monthly meeting.', ph: 'What’s on your mind?', sent: 'HR sees your message, never your name. You’ll see “Seen by HR” in My voice.' }
};
const SAMPLE = { i: 'A quiet room for focus work on each floor would really help.' };

export default class Share extends React.Component {
  constructor(props) {
    super(props);
    const st = props.start || 'q';
    const ty = st === 'i' ? 'i' : st === 'c' ? 'c' : 'q';
    this.state = { ty, msg: SAMPLE[ty] || '', typing: !!SAMPLE[ty], err: st === 'error', sent: st === 'sent', toast: '', G: 'bubble' };
  }
  render() {
    const s = this.state, t = T[s.ty];
    const hasGo = typeof this.props.onGo === 'function';
    const tyStyle = (on) => 'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; min-height: 104px; padding: 14px 10px; border-radius: 16px; cursor: pointer; color: #18181B; font-size: 15px; box-sizing: border-box; ' + (on ? 'border: 2px solid #18181B; background: #F4F4F5; font-weight: 700' : 'border: 2px solid #D4D4D8; background: #FFFFFF; font-weight: 500');
    const types = Object.keys(T).map((k) => { const on = s.ty === k; return { k, label: T[k].label, icon: T[k].icon, checked: on ? 'true' : 'false', style: tyStyle(on), pick: () => this.setState({ ty: k, err: false }) }; });
    const gOpts = [['bubble', 'Speech bubble'], ['card', 'Card']].map((o) => { const on = s.G === o[0]; return { label: o[1], pressed: on ? 'true' : 'false', style: 'min-height: 30px; padding: 0 10px; border-radius: 8px; font-size: 12px; cursor: pointer; ' + (on ? 'border: 0; background: #18181B; color: #FFFFFF; font-weight: 700' : 'border: 1.5px solid #D4D4D8; background: #FFFFFF; color: #18181B; font-weight: 500'), pick: () => this.setState({ G: o[0] }) }; });
    const mascot = s.typing ? 'Mascot, eyes closed' : 'Mascot will be here';
    const taStyle = 'font-size: 16px; line-height: 1.5; min-height: 180px; padding: 16px 18px; border-radius: 16px; resize: vertical; box-sizing: border-box; background: #FFFFFF; color: #18181B; border: ' + (s.err ? '2px solid #18181B' : '1.5px solid #A1A1AA');
    const send = () => { if (!(this.state.msg || '').trim()) { this.setState({ err: true }); return; } this.setState({ sent: true, err: false }); if (typeof this.props.onSent === 'function') this.props.onSent({ t: this.state.ty, msg: this.state.msg.trim() }); };
    const goVoice = (e) => { if (!hasGo) return; if (e && e.preventDefault) e.preventDefault(); this.props.onGo('voice'); };
    const again = () => this.setState({ sent: false, msg: '', typing: false, err: false });
    return (
      <div className="it2e es" style={css('position: relative; height: 100vh; min-height: 720px; overflow: hidden; background: #F4F4F5; font-family: Inter, system-ui, sans-serif; color: #18181B; display: flex; align-items: stretch')}>
        <main style={css('flex: 1 1 0; min-width: 0; align-self: stretch; min-height: 0; overflow-y: auto; padding: 24px 28px; box-sizing: border-box')}>
          <div style={css('width: 100%; max-width: 1080px; display: flex; flex-direction: column; gap: 18px')}>

            <h1 style={css('margin: 6px 0 0; font-size: 30px; letter-spacing: -0.01em')}>Share feedback</h1>

            {!s.sent && (
              <div style={css('display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 28px; align-items: center')}>
                <div style={css('min-width: 0; display: flex; flex-direction: column; gap: 18px')}>
                  <div style={css('display: flex; flex-direction: column; gap: 10px')}>
                    <span id="it2tyl" style={css('font-size: 15px; font-weight: 600')}>What is it?</span>
                    <div role="radiogroup" aria-labelledby="it2tyl" style={css('display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px')}>
                      {types.map((ty) => <button key={ty.k} type="button" className="ty" role="radio" aria-checked={ty.checked} onClick={ty.pick} {...sx(ty.style)}><Ico d={ty.icon} size={24} /><span>{ty.label}</span></button>)}
                    </div>
                  </div>

                  <div style={css('display: flex; flex-direction: column; gap: 8px')}>
                    <label htmlFor="it2msg" style={css('font-size: 15px; font-weight: 600')}>Your message</label>
                    <textarea id="it2msg" placeholder={t.ph} value={s.msg} onChange={(e) => this.setState({ msg: e.target.value, typing: !!e.target.value, err: false })} aria-invalid={s.err ? 'true' : 'false'} aria-describedby="it2err it2priv" style={css(taStyle)}></textarea>
                    {s.err && <span id="it2err" role="alert" style={css('font-size: 14px; font-weight: 600; color: #18181B')}>Write a few words first.</span>}
                    <span id="it2priv" style={css('display: flex; align-items: center; gap: 6px; font-size: 14px; color: #52525B')}>
                      <Ico size={15} sw={2} style={{ flex: 'none' }}><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></Ico>
                      HR never sees your name. Details like dates or your project can still give you away.
                    </span>
                  </div>

                  <div style={css('display: flex; align-items: center; justify-content: flex-end; gap: 12px; flex-wrap: wrap')}>
                    <button type="button" onClick={send} {...sx('min-height: 48px; padding: 0 28px; border-radius: 999px; border: 0; background: #18181B; color: #FFFFFF; font-size: 16px; font-weight: 700; cursor: pointer')}>Send</button>
                  </div>
                </div>
                {s.G === 'bubble' && (
                  <aside aria-label="What happens next" style={css('display: flex; flex-direction: column; align-items: flex-start; gap: 0')}>
                    <p style={css('position: relative; margin: 0 0 14px; padding: 14px 16px; border-radius: 20px; background: #FFFFFF; border: 1.5px solid #D4D4D8; font-size: 15px; line-height: 1.5; color: #18181B; box-sizing: border-box; width: 100%')}>{t.guide}<span aria-hidden="true" style={css('position: absolute; left: 64px; bottom: -9px; width: 16px; height: 16px; background: #FFFFFF; border-right: 1.5px solid #D4D4D8; border-bottom: 1.5px solid #D4D4D8; transform: rotate(45deg); box-sizing: border-box')}></span></p>
                    <div aria-hidden="true" style={css('width: 150px; height: 170px; flex: none; margin-left: 8px; border-radius: 75px 75px 24px 24px; border: 2px dashed #A1A1AA; background: #E4E4E7; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 12px; font-weight: 600; color: #52525B; line-height: 1.3; padding: 10px; box-sizing: border-box')}>{mascot}</div>
                  </aside>
                )}
                {s.G === 'card' && (
                  <aside aria-label="What happens next" style={css('display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 24px 20px; border-radius: 16px; background: #FFFFFF; border: 2px solid #D4D4D8; text-align: center; box-sizing: border-box')}>
                    <div aria-hidden="true" style={css('width: 110px; height: 110px; flex: none; border-radius: 999px; border: 2px dashed #A1A1AA; background: #F4F4F5; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 12px; font-weight: 600; color: #52525B; line-height: 1.3; padding: 8px; box-sizing: border-box')}>{mascot}</div>
                    <span style={css('font-size: 15px; line-height: 1.55; color: #27272A')}>{t.guide}</span>
                  </aside>
                )}
              </div>
            )}

            {s.sent && (
              <>
                <section className="pop" role="status" style={css('display: flex; align-items: center; gap: 20px; padding: 24px; border-radius: 20px; background: #FFFFFF; border: 2px solid #D4D4D8')}>
                  <div aria-hidden="true" style={css('width: 96px; height: 96px; flex: none; border-radius: 999px; border: 2px dashed #A1A1AA; background: #F4F4F5; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 11px; font-weight: 600; color: #52525B; line-height: 1.3; padding: 6px; box-sizing: border-box')}>Mascot will be here</div>
                  <div style={css('display: flex; flex-direction: column; gap: 6px')}><h2 style={css('margin: 0; font-size: 24px')}>Sent. Thanks for speaking up.</h2><span style={css('font-size: 16px; line-height: 1.5; color: #3F3F46')}>{t.sent}</span></div>
                </section>
                <div style={css('display: flex; gap: 10px; flex-wrap: wrap')}>
                  <a href="#" onClick={goVoice} {...sx('min-height: 46px; padding: 0 24px; display: inline-flex; align-items: center; border-radius: 999px; background: #18181B; color: #FFFFFF; text-decoration: none; font-size: 15px; font-weight: 700')}>See it in My voice</a>
                  <button type="button" onClick={again} {...sx('min-height: 46px; padding: 0 24px; border-radius: 999px; border: 2px solid #18181B; background: #FFFFFF; color: #18181B; font-size: 15px; font-weight: 700; cursor: pointer')}>Share something else</button>
                </div>
              </>
            )}

            {!!s.toast && <div role="status" className="pop" style={css('align-self: flex-start; padding: 10px 16px; border-radius: 12px; background: #18181B; color: #FFFFFF; font-size: 14px')}>{s.toast}</div>}
          </div>
        </main>
        <div role="group" aria-label="Prototype state (not part of the design)" style={css('position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%); z-index: 8; display: flex; align-items: center; gap: 6px; padding: 6px; border: 1.5px dashed #71717A; border-radius: 12px; background: #FFFFFF')}>
          <span style={css('font-size: 12px; font-weight: 700; color: #52525B; padding: 0 6px')}>Guide style</span>
          {gOpts.map((o) => <button key={o.label} type="button" onClick={o.pick} aria-pressed={o.pressed} style={css(o.style)}>{o.label}</button>)}
        </div>
      </div>
    );
  }
}
