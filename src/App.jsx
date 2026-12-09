import React, { useEffect, useState } from 'react';
import EmployeeApp from './employee/EmployeeApp.jsx';
import HRApp from './hr/HRApp.jsx';
import Ico from './lib/Ico.jsx';
import { RoleToggleContext } from './lib/roleToggle.js';

const THEME_KEY = 'cv-theme';

function initialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (e) { /* storage blocked: fall through */ }
  return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [role, setRole] = useState('employee');
  const [hidden, setHidden] = useState(false);
  const [theme, setTheme] = useState(initialTheme);
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* ignore */ }
  }, [theme]);
  const dark = theme === 'dark';
  const themeLabel = dark ? 'Switch to light mode' : 'Switch to dark mode';
  return (
    <RoleToggleContext.Provider value={setHidden}>
      {role === 'employee' ? <EmployeeApp /> : <HRApp />}
      {!hidden && (
        <div className="proto-controls">
          <button type="button" className="theme-toggle" onClick={() => setTheme(dark ? 'light' : 'dark')} aria-label={themeLabel} title={themeLabel}>
            {dark
              ? <Ico size={15} sw={2.2}><path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"></path></Ico>
              : <Ico size={15} sw={2.2} d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />}
          </button>
          <div className="role-toggle" role="group" aria-label="Switch prototype">
            <button type="button" aria-pressed={role === 'hr'} aria-label="HR" title="HR" onClick={() => setRole('hr')}>H</button>
            <button type="button" aria-pressed={role === 'employee'} aria-label="Employee" title="Employee" onClick={() => setRole('employee')}>E</button>
          </div>
        </div>
      )}
    </RoleToggleContext.Provider>
  );
}
