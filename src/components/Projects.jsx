import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GitBranch, ExternalLink, Code2 } from 'lucide-react';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { useMode } from '../context/ModeContext';

/* ─── Developer projects ─── */
const devProjects = [
  {
    title: 'PixelShop E-Commerce',
    description: 'Full-stack MERN e-commerce platform with auth, cart, and payment integration.',
    stack: ['React', 'Node.js', 'MongoDB', 'Express'],
    github: 'https://github.com/laxmiganeshchary',
    live: '#',
    gradient: 'from-indigo-500 to-purple-600',
    featured: true,
  },
  {
    title: 'TaskFlow Dashboard',
    description: 'Real-time project management tool with drag-and-drop and team collaboration.',
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    github: 'https://github.com/laxmiganeshchary',
    live: '#',
    gradient: 'from-blue-500 to-cyan-500',
    featured: true,
  },
  {
    title: 'BlogForge CMS',
    description: 'Content management system with rich text editor and SEO optimization.',
    stack: ['React', 'Express', 'SQLite', 'Python'],
    github: 'https://github.com/laxmiganeshchary',
    live: '#',
    gradient: 'from-violet-500 to-purple-700',
    featured: false,
  },
  {
    title: 'WeatherWave App',
    description: 'Responsive weather app with 7-day forecast and animated weather icons.',
    stack: ['React', 'REST API', 'CSS3'],
    github: 'https://github.com/laxmiganeshchary',
    live: '#',
    gradient: 'from-sky-400 to-blue-600',
    featured: false,
  },
  {
    title: 'CodeNotes Tracker',
    description: 'Developer note-taking app with code snippets, markdown, and syntax highlighting.',
    stack: ['React', 'Node.js', 'MySQL'],
    github: 'https://github.com/laxmiganeshchary',
    live: '#',
    gradient: 'from-emerald-500 to-teal-600',
    featured: false,
  },
];

/* ─── Photography gallery ─── */
/* Replace these placeholder URLs with your own images after adding them to /public/photos/ */
const photoCategories = ['All', 'Portrait', 'Nature', 'Events'];
const photos = [
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600', category: 'Nature', title: 'Mountain Serenity' },
  { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600', category: 'Portrait', title: 'Golden Hour Portrait' },
  { src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600', category: 'Events', title: 'Festival Lights' },
  { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600', category: 'Nature', title: 'Forest Path' },
  { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600', category: 'Portrait', title: 'Natural Light' },
  { src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600', category: 'Events', title: 'Concert Energy' },
  { src: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=600', category: 'Nature', title: 'Waterfall Calm' },
  { src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600', category: 'Portrait', title: 'Street Portrait' },
  { src: 'https://images.unsplash.com/photo-1496337589254-7e19d01cec44?w=600', category: 'Events', title: 'Wedding Moment' },
];

function DevProjectCard({ project, index }) {
  const { isDev } = useMode();
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="mode-card overflow-hidden group"
    >
      {/* Gradient header */}
      <div className={`h-40 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,white,transparent_70%)]" />
        <Code2 size={48} className="text-white/40 group-hover:text-white/60 transition-colors" />
        {project.featured && (
          <div className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-sm">
            ⭐ Featured
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--mode-text)' }}>{project.title}</h3>
        <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--mode-muted)' }}>{project.description}</p>
        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.stack.map(t => (
            <span key={t} className="text-xs px-2 py-1 rounded-md font-mono"
              style={{ background: 'rgba(99,102,241,0.15)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.25)' }}>
              {t}
            </span>
          ))}
        </div>
        {/* Links */}
        <div className="flex gap-3">
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className="btn-outline text-sm !py-2 !px-4">
            <GitBranch size={14} /> GitHub
          </a>
          <a href={project.live} target="_blank" rel="noopener noreferrer"
            className="btn-primary text-sm !py-2 !px-4">
            <ExternalLink size={14} /> Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { isDev, mode } = useMode();
  const [activeCategory, setActiveCategory] = useState('All');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const filteredPhotos = activeCategory === 'All'
    ? photos
    : photos.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative" style={{ background: 'var(--mode-bg)' }} ref={ref}>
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
            {isDev ? '// My Work' : '~ Visual Portfolio'}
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
                {isDev ? 'Featured Projects' : 'Photo Gallery'}
              </motion.span>
            </AnimatePresence>
          </h2>
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {isDev ? (
            <motion.div
              key="dev-projects"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {devProjects.map((project, i) => (
                <DevProjectCard key={project.title} project={project} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="photo-gallery"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Category filters */}
              <div className="flex justify-center flex-wrap gap-3 mb-10">
                {photoCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer"
                    style={{
                      background: activeCategory === cat ? 'linear-gradient(135deg, #d4a853, #e8c27a)' : 'var(--mode-card)',
                      color: activeCategory === cat ? '#000' : 'var(--mode-muted)',
                      border: activeCategory === cat ? 'none' : '1px solid var(--mode-border)',
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Masonry grid with lightbox */}
              <PhotoProvider>
                <div className="masonry-grid">
                  {filteredPhotos.map((photo, i) => (
                    <PhotoView key={`${photo.src}-${i}`} src={photo.src}>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.08 }}
                        className="relative rounded-xl overflow-hidden cursor-pointer group"
                        style={{ border: '1px solid var(--mode-border)' }}
                      >
                        <img
                          src={photo.src}
                          alt={photo.title}
                          loading="lazy"
                          className="w-full object-cover"
                          style={{ display: 'block' }}
                        />
                        {/* Hover overlay */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end"
                          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }}>
                          <p className="p-4 text-white text-sm font-medium">{photo.title}</p>
                        </div>
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                          <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                            <ExternalLink size={16} color="white" />
                          </div>
                        </div>
                      </motion.div>
                    </PhotoView>
                  ))}
                </div>
              </PhotoProvider>

              <p className="text-center mt-8 text-sm" style={{ color: 'var(--mode-muted)' }}>
                📸 Replace these with your real captured photos by adding them to <code className="font-mono" style={{ color: 'var(--mode-primary)' }}>/public/photos/</code>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
