import React, { useState } from 'react';
import EmployeeApp from './employee/EmployeeApp.jsx';
import HRApp from './hr/HRApp.jsx';
import { RoleToggleContext } from './lib/roleToggle.js';

export default function App() {
  const [role, setRole] = useState('employee');
  const [hidden, setHidden] = useState(false);
  return (
    <RoleToggleContext.Provider value={setHidden}>
      {role === 'employee' ? <EmployeeApp /> : <HRApp />}
      {!hidden && (
        <div className="role-toggle" role="group" aria-label="Switch prototype">
          <button type="button" aria-pressed={role === 'hr'} aria-label="HR" title="HR" onClick={() => setRole('hr')}>H</button>
          <button type="button" aria-pressed={role === 'employee'} aria-label="Employee" title="Employee" onClick={() => setRole('employee')}>E</button>
        </div>
      )}
    </RoleToggleContext.Provider>
  );
}
