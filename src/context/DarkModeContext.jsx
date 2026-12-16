import { createContext, useContext } from 'react';
import useDarkMode from '../hooks/useDarkMode';

const DarkModeContext = createContext({ isDark: true, toggleDark: () => {} });

export function DarkModeProvider({ children }) {
  const [isDark, toggleDark] = useDarkMode();
  return (
    <DarkModeContext.Provider value={{ isDark, toggleDark }}>
      {children}
    </DarkModeContext.Provider>
  );
}

export function useDarkModeContext() {
  return useContext(DarkModeContext);
}

export default DarkModeContext;
