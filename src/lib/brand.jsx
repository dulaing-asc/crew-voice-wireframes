import React from 'react';
import logo from '../design-system/assets/Logo/logo-wordmark.svg';
import logoOnInk from '../design-system/assets/Logo/logo-wordmark-on-ink.svg';
import navHome from '../design-system/assets/Navigation icons/nav-home.svg';
import navMyInbox from '../design-system/assets/Navigation icons/nav-my-inbox.svg';
import navSurveys from '../design-system/assets/Navigation icons/nav-surveys.svg';
import navFeedback from '../design-system/assets/Navigation icons/nav-feedback.svg';
import navThemes from '../design-system/assets/Navigation icons/nav-themes.svg';
import navReport from '../design-system/assets/Navigation icons/nav-monthly-report.svg';
import navSignOut from '../design-system/assets/Navigation icons/nav-sign-out.svg';
import navConcern from '../design-system/assets/Navigation icons/nav-report-a-concern.svg';
import navShare from '../design-system/assets/Navigation icons/nav-share-feedback.svg';
import tildeHello from '../design-system/assets/Mascot/tilde-hello.svg';
import tildeEyesClosed from '../design-system/assets/Mascot/tilde-eyes-closed.svg';
import tildeThumbsUp from '../design-system/assets/Mascot/tilde-thumbs-up.svg';
import tildeThinking from '../design-system/assets/Mascot/tilde-thinking.svg';
import tildeCalm from '../design-system/assets/Mascot/tilde-calm.svg';
import spotSurvey from '../design-system/assets/Illustrations/spot-survey.svg';
import spotCrew from '../design-system/assets/Illustrations/spot-crew-circle.svg';
import spotCaughtUp from '../design-system/assets/Illustrations/spot-all-caught-up.svg';
import spotPrivacy from '../design-system/assets/Illustrations/spot-privacy-shield.svg';

// Brand assets from the Crew Voice design system (src/design-system/assets).

export function Logo({ height = 26 }) {
  const st = { height, width: 'auto', display: 'block' };
  return (
    <>
      <img className="cv-logo-light" src={logo} alt="Crew Voice" style={st} />
      <img className="cv-logo-dark" src={logoOnInk} alt="Crew Voice" style={st} />
    </>
  );
}

const NAV = { home: navHome, voice: navMyInbox, surveys: navSurveys, feedback: navFeedback, topics: navThemes, reports: navReport, signout: navSignOut, concern: navConcern, share: navShare };

// Colourful navigation icon (32px grid). Places only, never actions.
export function NavIcon({ name, size = 28 }) {
  return <img src={NAV[name]} alt="" aria-hidden="true" width={size} height={size} style={{ flex: 'none', display: 'block' }} />;
}

const TILDE = { hello: tildeHello, eyesClosed: tildeEyesClosed, thumbsUp: tildeThumbsUp, thinking: tildeThinking, calm: tildeCalm };

// Tilde, the mascot. alt="" because the copy next to her carries the message.
export function Mascot({ pose = 'hello', size = 96, style }) {
  return <img className="cv-mascot" src={TILDE[pose]} alt="" aria-hidden="true" style={{ '--m-size': size + 'px', ...style }} />;
}

const SPOT = { survey: spotSurvey, crew: spotCrew, caughtUp: spotCaughtUp, privacy: spotPrivacy };

export function Spot({ name, size = 120 }) {
  return <img src={SPOT[name]} alt="" aria-hidden="true" width={size} height={size} style={{ display: 'block', flex: 'none', objectFit: 'contain' }} />;
}
