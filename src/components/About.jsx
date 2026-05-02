import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Terminal, Aperture, Zap, Heart } from 'lucide-react';
import { useMode } from '../context/ModeContext';
import profileImg from '../assets/profile.png';


const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const devStats = [
  { icon: Terminal, label: 'Projects Built', value: '10+' },
  { icon: Zap, label: 'Technologies', value: '15+' },
  { icon: Heart, label: 'Coffee Cups', value: '∞' },
];

const photoStats = [
  { icon: Aperture, label: 'Photos Shot', value: '500+' },
  { icon: Heart, label: 'Stories Told', value: '100+' },
  { icon: Zap, label: 'Editing Tools', value: '5+' },
];

export default function About() {
  const { isDev, mode } = useMode();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const stats = isDev ? devStats : photoStats;

  return (
    <section id="about" className="py-24 relative" style={{ background: 'var(--mode-bg)' }}>
      {/* Subtle top separator */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'var(--mode-border)' }} />

      <div className="section-wrapper" ref={ref}>
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Visual side */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-6"
          >
            {/* Profile card */}
            <motion.div variants={fadeUp} className="relative">
              <div
                className="rounded-2xl overflow-hidden aspect-square max-w-sm mx-auto"
                style={{ border: '2px solid var(--mode-border)', background: 'var(--mode-card)' }}
              >
                {/* Profile frame */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={mode}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full relative"
                  >
                    {/* Blurred background to fill the frame aesthetically */}
                    <div 
                      className="absolute inset-0 z-0 opacity-50 blur-xl scale-110 transition-all duration-500"
                      style={{ 
                        backgroundImage: `url(${profileImg})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    />

                    {/* Actual profile photo */}
                    <img
                      src={profileImg}
                      alt="Laxmiganesh Chary"
                      className="relative z-10 w-full h-full object-contain p-2 md:p-4 drop-shadow-2xl"
                      style={{ objectPosition: 'center' }}
                    />

                    {/* Cinematic gradient overlay at bottom */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: isDev
                          ? 'linear-gradient(to top, rgba(8,8,15,0.85) 0%, rgba(8,8,15,0.2) 40%, transparent 70%)'
                          : 'linear-gradient(to top, rgba(15,10,5,0.85) 0%, rgba(15,10,5,0.2) 40%, transparent 70%)',
                      }}
                    />

                    {/* Name badge overlaid on photo */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 text-center">
                      <p className="font-semibold text-base" style={{ color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
                        Laxmiganesh Chary
                      </p>
                      <p
                        className="text-xs mt-1 font-mono"
                        style={{
                          color: isDev ? '#a5b4fc' : '#fcd34d',
                          textShadow: '0 1px 4px rgba(0,0,0,0.8)',
                        }}
                      >
                        {isDev ? '{ Full Stack Developer }' : '📸 Photographer & Editor'}
                      </p>
                    </div>

                    {/* Mode-color border glow effect */}
                    <div
                      className="absolute inset-0 rounded-2xl pointer-events-none"
                      style={{
                        boxShadow: isDev
                          ? 'inset 0 0 30px rgba(99,102,241,0.15)'
                          : 'inset 0 0 30px rgba(212,168,83,0.15)',
                      }}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Decorative glow */}
              <div
                className="absolute -inset-4 rounded-3xl -z-10 blur-3xl opacity-20"
                style={{ background: `linear-gradient(135deg, var(--mode-gradient-from), var(--mode-gradient-to))` }}
              />
            </motion.div>

            {/* Stats */}
            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-4">
              {stats.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="mode-card p-4 text-center"
                >
                  <Icon size={20} className="mx-auto mb-2" style={{ color: 'var(--mode-primary)' }} />
                  <p className="text-2xl font-bold gradient-text">{value}</p>
                  <p className="text-xs mt-1" style={{ color: 'var(--mode-muted)' }}>{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-6"
          >
            <motion.div variants={fadeUp}>
              <p className="text-sm font-mono tracking-widest uppercase mb-3" style={{ color: 'var(--mode-primary)' }}>
                About Me
              </p>
              <h2
                className="section-heading"
                style={{
                  color: 'var(--mode-text)',
                  fontFamily: isDev ? "'Space Grotesk', sans-serif" : "'Playfair Display', serif",
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={mode}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    style={{ display: 'block' }}
                  >
                    {isDev ? 'Passionate Builder' : 'Visual Storyteller'}
                  </motion.span>
                </AnimatePresence>
              </h2>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-4"
              >
                {isDev ? (
                  <>
                    <p className="leading-relaxed" style={{ color: 'var(--mode-muted)' }}>
                      I'm a passionate Full Stack Developer from Hyderabad, India, currently mastering the <span style={{ color: 'var(--mode-primary)' }}>MERN stack</span> at NxtWave's CCBP 4.0 Intensive program. I love transforming complex problems into clean, elegant, and scalable web applications.
                    </p>
                    <p className="leading-relaxed" style={{ color: 'var(--mode-muted)' }}>
                      With hands-on experience in <span style={{ color: 'var(--mode-accent)' }}>Python, SQL, React, Node.js</span>, and a strong aptitude for creative problem-solving, I build digital products that are both functional and beautiful. I completed a <span style={{ color: 'var(--mode-primary)' }}>Python Developer internship at IntelliCloud Apps</span>, where I gained real-world software development experience.
                    </p>
                    <p className="leading-relaxed" style={{ color: 'var(--mode-muted)' }}>
                      Quick learner. Creative thinker. Analytical problem solver. I'm excited to contribute to teams building impactful, innovative web applications.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="leading-relaxed" style={{ color: 'var(--mode-muted)', fontStyle: 'italic' }}>
                      Photography, to me, is the art of slowing down. Every shutter click is a moment frozen in time — a mood, a story, an emotion that words can't quite capture.
                    </p>
                    <p className="leading-relaxed" style={{ color: 'var(--mode-muted)' }}>
                      I specialize in <span style={{ color: 'var(--mode-primary)' }}>portrait, nature, and event photography</span>, always chasing that perfect natural light. My editing style is cinematic and intentional — each photo is treated like a scene from a film.
                    </p>
                    <p className="leading-relaxed" style={{ color: 'var(--mode-muted)' }}>
                      Using tools like <span style={{ color: 'var(--mode-accent)' }}>Adobe Lightroom, Photoshop, and Snapseed</span>, I bring out depth and emotion in every image. Video editing with CapCut and Alight Motion lets me weave still moments into moving narratives.
                    </p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Tags */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mt-2">
              {(isDev
                ? ['MERN Stack', 'Python', 'SQL', 'Problem Solver', 'Fast Learner']
                : ['Portrait', 'Nature', 'Events', 'Video Editing', 'Lightroom']
              ).map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: isDev ? 'rgba(99,102,241,0.15)' : 'rgba(212,168,83,0.15)',
                    color: isDev ? '#a5b4fc' : '#fcd34d',
                    border: `1px solid ${isDev ? 'rgba(99,102,241,0.3)' : 'rgba(212,168,83,0.3)'}`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
