import React, { useState } from 'react';
import EmployeeApp from './employee/EmployeeApp.jsx';
import HRApp from './hr/HRApp.jsx';

export default function App() {
  const [role, setRole] = useState('employee');
  return (
    <>
      {role === 'employee' ? <EmployeeApp /> : <HRApp />}
      <div className="role-toggle" role="group" aria-label="Switch prototype">
        <button type="button" aria-pressed={role === 'hr'} onClick={() => setRole('hr')}>HR</button>
        <button type="button" aria-pressed={role === 'employee'} onClick={() => setRole('employee')}>Employee</button>
      </div>
    </>
  );
}
