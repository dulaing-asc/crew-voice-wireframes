import React from 'react';
import { css } from '../lib/css.js';
import Feedback from './Feedback.jsx';
import './hr.css';

// IT2-HR-Proto: the HR prototype shell. Feedback carries the side menu and loads the other screens.
export default function HRApp() {
  return (
    <div style={css('height: 100vh; min-height: 720px; background: #F4F4F5; font-family: Inter, system-ui, sans-serif; color: #18181B')}>
      <Feedback start="inbox" proto />
    </div>
  );
}
