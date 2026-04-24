import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Camera, ArrowUp } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin, InstagramIcon as Instagram } from './Icons';
import { useMode } from '../context/ModeContext';

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const { isDev, toggleMode } = useMode();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative py-12" style={{ background: 'var(--mode-bg)', borderTop: '1px solid var(--mode-border)' }}>
      <div className="section-wrapper">
        {/* Top row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-10">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, var(--mode-gradient-from), var(--mode-gradient-to))` }}>
              {isDev ? <Code2 size={16} color="white" /> : <Camera size={16} color="white" />}
            </div>
            <div>
              <p className="font-bold font-display text-lg" style={{ color: 'var(--mode-text)' }}>
                Pixel<span style={{ color: 'var(--mode-primary)' }}>&</span>Logic
              </p>
              <p className="text-xs" style={{ color: 'var(--mode-muted)' }}>
                {isDev ? 'Full Stack Developer' : 'Photographer & Editor'}
              </p>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm transition-colors duration-200"
                style={{ color: 'var(--mode-muted)' }}
                onMouseEnter={e => e.target.style.color = 'var(--mode-primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--mode-muted)'}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex gap-3">
            {[
              ...(isDev ? [{ Icon: Github, href: 'https://github.com/Ganeshchary30', label: 'GitHub' }] : []),
              { Icon: Linkedin, href: 'https://linkedin.com/in/laxmiganeshchary-velisoju-648099282', label: 'LinkedIn' },
              { Icon: Instagram, href: 'https://www.instagram.com/_.ganesh._photography._?igsh=MTZlMDg1cGFxZzd0eA==', label: 'Instagram' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300"
                style={{ background: 'var(--mode-card)', border: '1px solid var(--mode-border)', color: 'var(--mode-muted)' }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--mode-primary)';
                  e.currentTarget.style.borderColor = 'var(--mode-primary)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--mode-muted)';
                  e.currentTarget.style.borderColor = 'var(--mode-border)';
                }}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px mb-8" style={{ background: 'var(--mode-border)' }} />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm" style={{ color: 'var(--mode-muted)' }}>
            © {new Date().getFullYear()} Laxmiganesh Chary Velisoju. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleMode}
              className="text-xs font-mono px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer"
              style={{
                background: isDev ? 'rgba(99,102,241,0.15)' : 'rgba(212,168,83,0.15)',
                color: isDev ? '#a5b4fc' : '#fcd34d',
                border: `1px solid ${isDev ? 'rgba(99,102,241,0.3)' : 'rgba(212,168,83,0.3)'}`,
              }}
              id="footer-mode-toggle"
            >
              {isDev ? '📸 Switch to Photo' : '💻 Switch to Dev'}
            </button>
            <button
              onClick={scrollTop}
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 cursor-pointer"
              style={{ background: 'var(--mode-card)', border: '1px solid var(--mode-border)', color: 'var(--mode-muted)' }}
              id="footer-scroll-top"
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--mode-primary)';
                e.currentTarget.style.color = 'var(--mode-primary)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--mode-border)';
                e.currentTarget.style.color = 'var(--mode-muted)';
              }}
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
