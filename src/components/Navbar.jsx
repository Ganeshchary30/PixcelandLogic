import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2, Camera } from 'lucide-react';
import { useMode } from '../context/ModeContext';

const devLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const photoLinks = [
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Timeline', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { mode, toggleMode, isDev } = useMode();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const links = isDev ? devLinks : photoLinks;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: scrolled
          ? isDev
            ? 'rgba(8,8,15,0.9)'
            : 'rgba(15,10,5,0.9)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? `1px solid var(--mode-border)` : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      <div className="section-wrapper">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group" id="nav-logo">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, var(--mode-gradient-from), var(--mode-gradient-to))` }}>
              {isDev
                ? <Code2 size={16} color="white" />
                : <Camera size={16} color="white" />}
            </div>
            <span className="font-display font-bold text-lg" style={{ color: 'var(--mode-text)' }}>
              Pixel<span style={{ color: 'var(--mode-primary)' }}>&</span>Logic
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: 'var(--mode-muted)' }}
                onMouseEnter={e => e.target.style.color = 'var(--mode-primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--mode-muted)'}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mode toggle + hamburger */}
          <div className="flex items-center gap-3">
            {/* Toggle pill */}
            <div className="flex items-center gap-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-full p-1">
              <button
                onClick={() => !isDev && toggleMode()}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-400 cursor-pointer ${
                  isDev
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                    : 'text-white/50 hover:text-white/80'
                }`}
                id="nav-toggle-dev"
              >
                <Code2 size={12} />
                <span className="hidden sm:inline">Dev</span>
              </button>
              <button
                onClick={() => isDev && toggleMode()}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-400 cursor-pointer ${
                  !isDev
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-black shadow-lg'
                    : 'text-white/50 hover:text-white/80'
                }`}
                id="nav-toggle-photo"
              >
                <Camera size={12} />
                <span className="hidden sm:inline">Photo</span>
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-lg"
              style={{ color: 'var(--mode-text)', background: 'var(--mode-card)' }}
              onClick={() => setMenuOpen(o => !o)}
              id="nav-hamburger"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
            style={{ background: 'var(--mode-surface)', borderBottom: '1px solid var(--mode-border)' }}
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {links.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="py-2 text-sm font-medium"
                  style={{ color: 'var(--mode-muted)' }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
