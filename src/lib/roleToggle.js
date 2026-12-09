import { createContext } from 'react';

// Lets a screen hide the HR / Employee toggle (e.g. while an employee answers a survey).
// The value is a setter: call it with true to hide the toggle, false to show it.
export const RoleToggleContext = createContext(() => {});
