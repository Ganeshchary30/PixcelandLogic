import React from 'react';
import { Monitor, Camera } from 'lucide-react';
import { useMode } from '../context/ModeContext';

export default function ModeToggle({ size = 'default' }) {
  const { isDev, toggleMode } = useMode();
  const isSmall = size === 'small';

  return (
    <div
      className="flex items-center gap-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-full p-1"
      style={{ display: 'inline-flex' }}
    >
      <button
        onClick={() => !isDev && toggleMode()}
        className={`
          flex items-center gap-1.5 rounded-full font-semibold transition-all duration-400 cursor-pointer
          ${isSmall ? 'px-3 py-1.5 text-xs' : 'px-5 py-2 text-sm'}
          ${isDev
            ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
            : 'text-white/50 hover:text-white/80'}
        `}
        id="mode-toggle-dev"
        aria-label="Switch to Developer Mode"
      >
        <Monitor size={isSmall ? 12 : 14} />
        {!isSmall && 'Developer Mode'}
      </button>

      <button
        onClick={() => isDev && toggleMode()}
        className={`
          flex items-center gap-1.5 rounded-full font-semibold transition-all duration-400 cursor-pointer
          ${isSmall ? 'px-3 py-1.5 text-xs' : 'px-5 py-2 text-sm'}
          ${!isDev
            ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-black shadow-lg'
            : 'text-white/50 hover:text-white/80'}
        `}
        id="mode-toggle-photo"
        aria-label="Switch to Photographer Mode"
      >
        <Camera size={isSmall ? 12 : 14} />
        {!isSmall && 'Photographer Mode'}
      </button>
    </div>
  );
}
