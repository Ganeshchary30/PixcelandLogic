import React, { createContext, useContext, useState, useEffect } from 'react';

const ModeContext = createContext();

export function ModeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    try {
      return localStorage.getItem('pixelandlogic-mode') || 'dev';
    } catch {
      return 'dev';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
    try {
      localStorage.setItem('pixelandlogic-mode', mode);
    } catch {}
  }, [mode]);

  const toggleMode = () => setMode(m => m === 'dev' ? 'photo' : 'dev');

  return (
    <ModeContext.Provider value={{ mode, toggleMode, isDev: mode === 'dev', isPhoto: mode === 'photo' }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error('useMode must be used inside ModeProvider');
  return ctx;
}
