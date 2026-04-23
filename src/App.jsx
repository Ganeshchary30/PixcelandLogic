import React, { useEffect, useRef } from 'react';
import { useMode } from './context/ModeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Collaboration from './components/Collaboration';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

function CursorGlow() {
  const glowRef = useRef(null);
  useEffect(() => {
    const move = e => {
      if (glowRef.current) {
        glowRef.current.style.left = e.clientX + 'px';
        glowRef.current.style.top = e.clientY + 'px';
      }
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return <div ref={glowRef} className="cursor-glow" style={{ position: 'fixed', pointerEvents: 'none', zIndex: 0 }} />;
}

function App() {
  const { mode } = useMode();

  return (
    <div
      className="min-h-screen relative overflow-x-hidden"
      style={{ background: 'var(--mode-bg)', color: 'var(--mode-text)', transition: 'background 0.7s ease, color 0.5s ease' }}
    >
      <CursorGlow />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Collaboration />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
