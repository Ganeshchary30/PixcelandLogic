import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useMode } from '../context/ModeContext';

/* ─── Dev skills with CDN logo URLs ─── */
const devSkillGroups = [
  {
    group: 'Frontend',
    skills: [
      { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Bootstrap', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
    ],
  },
  {
    group: 'Backend',
    skills: [
      { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'Express.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
      { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    ],
  },
  {
    group: 'Databases',
    skills: [
      { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'SQLite', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg' },
    ],
  },
  {
    group: 'Tools',
    skills: [
      { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'GitHub', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      { name: 'VS Code', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
      { name: 'Vercel', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg' },
    ],
  },
];

/* ─── Photo skills ─── */
const photoSkillGroups = [
  {
    group: 'Photo Editing',
    skills: [
      { name: 'Lightroom', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b6/Adobe_Photoshop_Lightroom_CC_logo.svg', emoji: '🎞️' },
      { name: 'Photoshop', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg', emoji: '🖌️' },
      { name: 'Snapseed', logo: null, emoji: '📸' },
    ],
  },
  {
    group: 'Video Editing',
    skills: [
      { name: 'CapCut', logo: null, emoji: '🎬' },
      { name: 'Alight Motion', logo: null, emoji: '✨' },
      { name: 'VN Editor', logo: null, emoji: '🎥' },
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 20 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.06, ease: [0.4, 0, 0.2, 1] },
  }),
};

function SkillCard({ skill, index, isDev }) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="skill-card"
      style={!isDev ? {
        background: 'rgba(212,168,83,0.08)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(212,168,83,0.2)',
      } : {}}
    >
      {skill.logo ? (
        <img
          src={skill.logo}
          alt={skill.name}
          loading="lazy"
          style={{
            width: 48,
            height: 48,
            objectFit: 'contain',
            filter: isDev && skill.name === 'GitHub' ? 'invert(1)' : 'none',
          }}
          onError={e => { e.target.style.display = 'none'; }}
        />
      ) : (
        <span style={{ fontSize: 36 }}>{skill.emoji}</span>
      )}
      <p className="text-xs font-medium text-center" style={{ color: 'var(--mode-text)' }}>
        {skill.name}
      </p>
    </motion.div>
  );
}

export default function Skills() {
  const { isDev, mode } = useMode();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const groups = isDev ? devSkillGroups : photoSkillGroups;

  return (
    <section id="skills" className="py-24 relative" style={{ background: 'var(--mode-surface)' }} ref={ref}>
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
            {isDev ? '// Skills & Tech Stack' : '~ Tools of the Craft'}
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
                {isDev ? 'My Tech Arsenal' : 'My Creative Toolkit'}
              </motion.span>
            </AnimatePresence>
          </h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: 'var(--mode-muted)' }}>
            {isDev
              ? 'Technologies and tools I use to build scalable, modern web applications.'
              : 'Software and applications I use to craft compelling visual stories.'}
          </p>
        </motion.div>

        {/* Skill groups */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-12"
          >
            {groups.map((group, gi) => (
              <div key={group.group}>
                {/* Group label */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: gi * 0.1 }}
                  className="flex items-center gap-4 mb-6"
                >
                  <span
                    className="text-sm font-mono font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--mode-primary)' }}
                  >
                    {group.group}
                  </span>
                  <div className="flex-1 h-px" style={{ background: 'var(--mode-border)' }} />
                </motion.div>

                {/* Cards grid */}
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
                  {group.skills.map((skill, si) => (
                    <SkillCard
                      key={skill.name}
                      skill={skill}
                      index={gi * 10 + si}
                      isDev={isDev}
                    />
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
