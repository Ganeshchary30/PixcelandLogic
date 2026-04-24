import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Code2, Camera, ExternalLink } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin, InstagramIcon as Instagram } from './Icons';
import { useMode } from '../context/ModeContext';

/* ─── Anti-gravity physics particles ─── */
class Particle {
  constructor(canvas, isDev) {
    this.canvas = canvas;
    this.reset(isDev);
  }
  reset(isDev) {
    this.x = Math.random() * this.canvas.width;
    this.y = Math.random() * this.canvas.height;
    this.vx = (Math.random() - 0.5) * 0.8;
    this.vy = (Math.random() - 0.5) * 0.8;
    this.size = Math.random() * 3 + 1;
    this.opacity = Math.random() * 0.6 + 0.1;
    this.color = isDev
      ? `hsl(${220 + Math.random() * 80}, 80%, 70%)`   // indigo/purple
      : `hsl(${30 + Math.random() * 30}, 80%, 70%)`;    // amber/gold
  }
  update(mouse, W, H) {
    const dx = this.x - mouse.x;
    const dy = this.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 120) {
      const force = (120 - dist) / 120;
      this.vx += (dx / dist) * force * 0.5;
      this.vy += (dy / dist) * force * 0.5;
    }
    this.vx *= 0.97;
    this.vy *= 0.97;
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0) this.x = W;
    if (this.x > W) this.x = 0;
    if (this.y < 0) this.y = H;
    if (this.y > H) this.y = 0;
  }
  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

/* ─── Floating code/camera elements ─── */
const devFloatItems = ['React', 'Node.js', 'MongoDB', 'Python', 'TypeScript', 'Express', 'Git', 'SQL'];
const photoFloatItems = ['f/1.8', 'ISO 200', '1/500s', 'RAW', 'Lightroom', 'Portrait', 'Golden Hour', 'DSLR'];

export default function Hero() {
  const { isDev, toggleMode, mode } = useMode();
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animRef = useRef(null);
  const mouse = useRef({ x: -999, y: -999 });

  // Canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Create particles
    particlesRef.current = Array.from({ length: 80 }, () => new Particle(canvas, isDev));

    const draw = () => {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Draw connection lines
      ctx.lineWidth = 0.4;
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const p1 = particlesRef.current[i];
          const p2 = particlesRef.current[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.globalAlpha = (1 - dist / 100) * 0.2;
            ctx.strokeStyle = isDev ? '#6366f1' : '#d4a853';
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      // Update and draw particles
      particlesRef.current.forEach(p => {
        p.update(mouse.current, W, H);
        p.draw(ctx);
      });

      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    const handleMouse = e => {
      const rect = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    window.addEventListener('mousemove', handleMouse);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, [isDev]);

  // Re-color particles on mode change
  useEffect(() => {
    particlesRef.current.forEach(p => {
      p.color = isDev
        ? `hsl(${220 + Math.random() * 80}, 80%, 70%)`
        : `hsl(${30 + Math.random() * 30}, 80%, 70%)`;
    });
  }, [isDev]);

  const floatItems = isDev ? devFloatItems : photoFloatItems;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: `var(--mode-bg)` }}
    >
      {/* Animated canvas background */}
      <canvas ref={canvasRef} className="hero-canvas" />

      {/* Radial gradient overlays */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDev
            ? 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(99,102,241,0.12) 0%, transparent 70%)'
            : 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,168,83,0.12) 0%, transparent 70%)',
          transition: 'background 0.8s ease',
        }}
      />

      {/* Floating label pills */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {floatItems.map((item, i) => (
          <motion.div
            key={`${mode}-${item}`}
            className="absolute text-xs font-mono font-medium px-3 py-1.5 rounded-full"
            style={{
              left: `${10 + (i * 11) % 80}%`,
              top: `${15 + (i * 13) % 70}%`,
              background: isDev ? 'rgba(99,102,241,0.15)' : 'rgba(212,168,83,0.15)',
              border: `1px solid ${isDev ? 'rgba(99,102,241,0.3)' : 'rgba(212,168,83,0.3)'}`,
              color: isDev ? '#a5b4fc' : '#fcd34d',
              backdropFilter: 'blur(8px)',
            }}
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{
              opacity: [0.4, 0.8, 0.4],
              y: [0, -15, 0],
              scale: 1,
            }}
            transition={{
              opacity: { duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' },
              y: { duration: 4 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 },
              scale: { duration: 0.5, delay: i * 0.1 },
            }}
          >
            {item}
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center section-wrapper flex flex-col items-center gap-8 pt-20">

        {/* Mode toggle */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full p-1"
        >
          <button
            onClick={() => !isDev && toggleMode()}
            className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-400 cursor-pointer ${
              isDev
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                : 'text-white/50 hover:text-white/80'
            }`}
            id="hero-toggle-dev"
          >
            <Code2 size={14} />
            Developer Mode
          </button>
          <button
            onClick={() => isDev && toggleMode()}
            className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-400 cursor-pointer ${
              !isDev
                ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-black shadow-lg'
                : 'text-white/50 hover:text-white/80'
            }`}
            id="hero-toggle-photo"
          >
            <Camera size={14} />
            Photographer Mode
          </button>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="text-sm font-mono tracking-widest uppercase mb-3" style={{ color: 'var(--mode-primary)' }}>
            Laxmiganesh Chary Velisoju
          </p>
        </motion.div>

        {/* Dynamic title */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <h1
              className="font-bold leading-tight"
              style={{
                fontSize: 'clamp(2.2rem, 6vw, 5rem)',
                fontFamily: isDev ? "'Space Grotesk', sans-serif" : "'Playfair Display', serif",
              }}
            >
              {isDev ? (
                <>
                  <span className="gradient-text">Full Stack</span>
                  <br />
                  <span style={{ color: 'var(--mode-text)' }}>Developer</span>
                </>
              ) : (
                <>
                  <span className="gradient-text">Photographer</span>
                  <br />
                  <span style={{ color: 'var(--mode-text)' }}>& Visual Storyteller</span>
                </>
              )}
            </h1>

            <p
              className="text-lg max-w-2xl leading-relaxed"
              style={{ color: 'var(--mode-muted)', fontFamily: isDev ? 'inherit' : "'Playfair Display', serif", fontStyle: isDev ? 'normal' : 'italic' }}
            >
              {isDev
                ? 'Building scalable web experiences with MERN stack. Turning complex problems into elegant, functional products.'
                : 'Capturing moments that matter. Every frame tells a story — raw, honest, and visually immersive.'}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#projects" className="btn-primary" id="hero-cta-work">
            {isDev ? <><Code2 size={16} /> View Work</> : <><Camera size={16} /> View Gallery</>}
          </a>
          <a href="#contact" className="btn-outline" id="hero-cta-contact">
            Contact Me
          </a>
          {isDev && (
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} id="hero-cta-resume">
              <ExternalLink size={16} /> Resume
            </a>
          )}
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center gap-4"
        >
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
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
              style={{ background: 'var(--mode-card)', border: '1px solid var(--mode-border)', color: 'var(--mode-muted)' }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--mode-primary)';
                e.currentTarget.style.color = 'var(--mode-primary)';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--mode-border)';
                e.currentTarget.style.color = 'var(--mode-muted)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <Icon size={16} />
            </a>
          ))}
        </motion.div>

        {/* Scroll arrow */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ opacity: { delay: 1 }, y: { duration: 2, repeat: Infinity } }}
          className="mt-4"
          style={{ color: 'var(--mode-muted)' }}
        >
          <ArrowDown size={22} />
        </motion.a>
      </div>
    </section>
  );
}
