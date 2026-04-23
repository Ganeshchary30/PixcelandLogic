import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Globe, Palette, Film, ArrowRight } from 'lucide-react';
import { useMode } from '../context/ModeContext';

const services = [
  {
    icon: Globe,
    title: 'Portfolio Websites',
    desc: 'Custom-coded, fully responsive portfolio sites that showcase your work with stunning animations and clean UX.',
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    desc: 'Cohesive visual branding — from logo design to color systems — that makes your brand unmistakable.',
  },
  {
    icon: Film,
    title: 'Visual Storytelling',
    desc: 'Photography + video editing that communicates your story with emotional depth and cinematic quality.',
  },
];

export default function Collaboration() {
  const { isDev } = useMode();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="collaboration" className="py-24 relative overflow-hidden" style={{ background: 'var(--mode-bg)' }} ref={ref}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'var(--mode-border)' }} />

      <div className="section-wrapper">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono tracking-widest uppercase mb-3" style={{ color: 'var(--mode-primary)' }}>
            Where code meets creativity
          </p>
          <h2
            className="section-heading"
            style={{
              color: 'var(--mode-text)',
              fontFamily: isDev ? "'Space Grotesk', sans-serif" : "'Playfair Display', serif",
            }}
          >
            The Pixel & Logic Way
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base leading-relaxed" style={{ color: 'var(--mode-muted)' }}>
            Development and photography are two languages that speak the same truth — precision + emotion.
            Together they create digital experiences that are both technically excellent and visually unforgettable.
          </p>
        </motion.div>

        {/* Split visual */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid md:grid-cols-2 rounded-2xl overflow-hidden mb-16"
          style={{ border: '1px solid var(--mode-border)', minHeight: 280 }}
        >
          {/* Left — Code */}
          <div
            className="p-10 flex flex-col justify-center"
            style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(168,85,247,0.1))' }}
          >
            <p className="text-xs font-mono tracking-wider uppercase mb-4" style={{ color: '#6366f1' }}>💻 Developer</p>
            <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--mode-text)', fontFamily: "'Space Grotesk', sans-serif" }}>
              Built to Perform
            </h3>
            <p style={{ color: 'var(--mode-muted)' }} className="text-sm leading-relaxed">
              Clean code, scalable architecture, and blazing-fast websites — engineered for results.
              Every line of code serves a purpose.
            </p>
            <code className="mt-4 text-xs px-3 py-2 rounded-lg font-mono"
              style={{ background: 'rgba(99,102,241,0.1)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.2)' }}>
              {'const vision = code + creativity;'}
            </code>
          </div>

          {/* Right — Photo */}
          <div
            className="p-10 flex flex-col justify-center"
            style={{ background: 'linear-gradient(135deg, rgba(212,168,83,0.15), rgba(232,194,122,0.1))' }}
          >
            <p className="text-xs font-mono tracking-wider uppercase mb-4" style={{ color: '#d4a853' }}>📸 Photographer</p>
            <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--mode-text)', fontFamily: "'Playfair Display', serif" }}>
              Made to Feel
            </h3>
            <p style={{ color: 'var(--mode-muted)' }} className="text-sm leading-relaxed italic">
              Visuals that stop the scroll. Photography and video editing that translate emotion into images
              your audience will remember.
            </p>
            <p className="mt-4 text-sm" style={{ color: '#d4a853', fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>
              "Every frame is a feeling."
            </p>
          </div>
        </motion.div>

        {/* Services */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {services.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
              className="mode-card p-7"
            >
              <div
                className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, var(--mode-gradient-from), var(--mode-gradient-to))` }}
              >
                <Icon size={22} color="white" />
              </div>
              <h3 className="font-bold mb-2" style={{ color: 'var(--mode-text)' }}>{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--mode-muted)' }}>{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center rounded-2xl p-12"
          style={{
            background: `linear-gradient(135deg, var(--mode-surface), var(--mode-card))`,
            border: '1px solid var(--mode-border)',
          }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4"
            style={{
              color: 'var(--mode-text)',
              fontFamily: isDev ? "'Space Grotesk', sans-serif" : "'Playfair Display', serif",
            }}>
            Let's build your digital identity together
          </h3>
          <p className="mb-8 max-w-xl mx-auto" style={{ color: 'var(--mode-muted)' }}>
            Whether you need a stunning website, powerful branding, or captivating visuals — I bring both worlds together.
          </p>
          <a href="#contact" className="btn-primary text-base" id="collab-cta">
            Start a Conversation <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
