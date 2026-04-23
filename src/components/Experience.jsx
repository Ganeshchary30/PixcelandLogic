import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, GraduationCap } from 'lucide-react';
import { useMode } from '../context/ModeContext';

const timeline = [
  {
    type: 'work',
    title: 'Python Developer Intern',
    org: 'IntelliCloud Apps Private Limited',
    period: 'Sep 2025 – Oct 2025',
    location: 'Hyderabad',
    devDesc: 'Applied Python skills to real-world software development. Built automation scripts, REST APIs, and participated in Agile sprints. Strengthened problem-solving and coding best practices.',
    photoDesc: 'Alongside development, used free time to photograph the tech workspace, capturing the energy and creativity of a startup environment.',
    tags: ['Python', 'REST APIs', 'Agile'],
  },
  {
    type: 'edu',
    title: 'Master of Computer Applications (MCA)',
    org: "Aurora's Post Graduation College",
    period: 'Oct 2024 – Oct 2026',
    location: 'Hyderabad',
    devDesc: 'Advanced study of computer science, software engineering, data structures, and information technology. Building expertise in full-stack development and system design.',
    photoDesc: 'College life offered beautiful architecture and vibrant campus events — a perfect canvas for portrait and event photography.',
    tags: ['MCA', 'Information Technology', 'Software Engineering'],
  },
  {
    type: 'edu',
    title: 'Bachelor of Science — Computer Science',
    org: 'Osmania University',
    period: 'Jul 2020 – Jul 2023',
    location: 'Hyderabad',
    devDesc: 'Foundation in core CS concepts: algorithms, data structures, databases, and programming. Developed strong logical thinking and analytical problem-solving.',
    photoDesc: 'First introduced to photography during college fests and campus events. Developed an eye for composition and natural light.',
    tags: ['B.Sc CS', 'Algorithms', 'Databases'],
  },
  {
    type: 'edu',
    title: 'Intermediate — MPC',
    org: 'Sri Chaitanya College of Education',
    period: 'Jun 2018 – Mar 2020',
    location: 'Hyderabad',
    devDesc: 'Mathematics, Physics, and Chemistry laid the foundation for logical thinking and engineering mindset.',
    photoDesc: 'Mathematics taught me precision; photography taught me creativity — both came together naturally.',
    tags: ['Mathematics', 'Physics', 'Chemistry'],
  },
  {
    type: 'edu',
    title: 'Secondary Education — Xth Standard',
    org: 'ZP High School Mogilipaka, Yadadri Bhongir',
    period: 'Jul 2017 – Apr 2018',
    location: 'Yadadri Bhongir',
    devDesc: 'Academic foundation completed with strong performance across subjects.',
    photoDesc: 'Rural landscapes and childhood moments sparked the first love for capturing life through a lens.',
    tags: ['SSC'],
  },
];

export default function Experience() {
  const { isDev, mode } = useMode();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="py-24 relative" style={{ background: 'var(--mode-surface)' }} ref={ref}>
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
            {isDev ? '// My Journey' : '~ My Story'}
          </p>
          <h2
            className="section-heading"
            style={{
              color: 'var(--mode-text)',
              fontFamily: isDev ? "'Space Grotesk', sans-serif" : "'Playfair Display', serif",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.span key={mode} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }} style={{ display: 'block' }}>
                {isDev ? 'Experience & Education' : 'Journey & Milestones'}
              </motion.span>
            </AnimatePresence>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line — desktop only */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5"
            style={{ background: `linear-gradient(to bottom, var(--mode-primary), var(--mode-accent))`, transform: 'translateX(-50%)' }}
          />

          <div className="flex flex-col gap-10">
            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.12, duration: 0.55 }}
                  className={`relative md:grid md:grid-cols-2 md:gap-12 items-center`}
                >
                  {/* Center dot */}
                  <div
                    className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full items-center justify-center z-10"
                    style={{ background: 'var(--mode-bg)', border: `3px solid var(--mode-primary)`, boxShadow: 'var(--mode-glow)' }}
                  >
                    <div className="w-2 h-2 rounded-full" style={{ background: 'var(--mode-primary)' }} />
                  </div>

                  {/* Left card or spacer */}
                  {isLeft ? (
                    <>
                      <div className="md:text-right">
                        <TimelineCard item={item} isDev={isDev} mode={mode} />
                      </div>
                      <div />
                    </>
                  ) : (
                    <>
                      <div />
                      <div>
                        <TimelineCard item={item} isDev={isDev} mode={mode} />
                      </div>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({ item, isDev, mode }) {
  const Icon = item.type === 'work' ? Briefcase : GraduationCap;
  return (
    <div className="mode-card p-6 relative">
      <div className="flex items-start gap-3 mb-3">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: `linear-gradient(135deg, var(--mode-gradient-from), var(--mode-gradient-to))` }}
        >
          <Icon size={16} color="white" />
        </div>
        <div>
          <h3 className="font-semibold text-base leading-snug" style={{ color: 'var(--mode-text)' }}>
            {item.title}
          </h3>
          <p className="text-sm font-medium" style={{ color: 'var(--mode-primary)' }}>{item.org}</p>
        </div>
      </div>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs font-mono px-2 py-1 rounded-md"
          style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--mode-muted)', border: '1px solid var(--mode-border)' }}>
          {item.period}
        </span>
        <span className="text-xs" style={{ color: 'var(--mode-muted)' }}>📍 {item.location}</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={mode}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="text-sm leading-relaxed"
          style={{ color: 'var(--mode-muted)', fontStyle: !isDev ? 'italic' : 'normal' }}
        >
          {isDev ? item.devDesc : item.photoDesc}
        </motion.p>
      </AnimatePresence>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {item.tags.map(t => (
          <span key={t} className="text-xs px-2 py-0.5 rounded-full font-mono"
            style={{ background: isDev ? 'rgba(99,102,241,0.12)' : 'rgba(212,168,83,0.12)', color: isDev ? '#a5b4fc' : '#fcd34d' }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
