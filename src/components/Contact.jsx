import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, Mail, Phone, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin, InstagramIcon as Instagram } from './Icons';
import { useMode } from '../context/ModeContext';

export default function Contact() {
  const { isDev } = useMode();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error'

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('loading');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '860a0cb6-c19a-45b6-b6c6-a05b160f892f',
          subject: `New Portfolio Message from ${form.name}`,
          from_name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => setStatus(null), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus(null), 4000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus(null), 4000);
    }
  };

  const socials = [
    ...(isDev ? [{ Icon: Github, href: 'https://github.com/Ganeshchary30', label: 'GitHub' }] : []),
    { Icon: Linkedin, href: 'https://linkedin.com/in/laxmiganeshchary-velisoju-648099282', label: 'LinkedIn' },
    { Icon: Instagram, href: 'https://www.instagram.com/_.ganesh._photography._?igsh=MTZlMDg1cGFxZzd0eA==', label: 'Instagram' },
  ];

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: 12,
    border: `1px solid var(--mode-border)`,
    background: 'var(--mode-card)',
    color: 'var(--mode-text)',
    fontSize: 14,
    outline: 'none',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit',
  };

  return (
    <section id="contact" className="py-24 relative" style={{ background: 'var(--mode-surface)' }} ref={ref}>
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
            {isDev ? '// Get in Touch' : '~ Let\'s Connect'}
          </p>
          <h2
            className="section-heading"
            style={{
              color: 'var(--mode-text)',
              fontFamily: isDev ? "'Space Grotesk', sans-serif" : "'Playfair Display', serif",
            }}
          >
            Contact Me
          </h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: 'var(--mode-muted)' }}>
            Have a project idea, collaboration, or just want to say hi? I'm always open to meaningful conversations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* Contact info */}
            <div className="mode-card p-7 flex flex-col gap-5">
              <h3 className="font-bold text-lg" style={{ color: 'var(--mode-text)' }}>
                Let's work together
              </h3>
              {[
                { Icon: Mail, label: 'Email', value: 'laxmiganeshchary@gmail.com', href: 'mailto:laxmiganeshchary@gmail.com' },
                { Icon: Phone, label: 'Phone', value: '+91 86398 26120', href: 'tel:+918639826120' },
                { Icon: MapPin, label: 'Location', value: 'Hyderabad, Telangana, India', href: null },
              ].map(({ Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `linear-gradient(135deg, var(--mode-gradient-from), var(--mode-gradient-to))` }}>
                    <Icon size={16} color="white" />
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: 'var(--mode-muted)' }}>{label}</p>
                    {href
                      ? <a href={href} className="text-sm font-medium hover:underline" style={{ color: 'var(--mode-text)' }}>{value}</a>
                      : <p className="text-sm font-medium" style={{ color: 'var(--mode-text)' }}>{value}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="mode-card p-7">
              <h3 className="font-bold mb-4" style={{ color: 'var(--mode-text)' }}>Follow Me</h3>
              <div className="flex gap-4">
                {socials.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300"
                    style={{ background: 'var(--mode-bg)', border: '1px solid var(--mode-border)', color: 'var(--mode-muted)' }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'var(--mode-primary)';
                      e.currentTarget.style.color = 'var(--mode-primary)';
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = 'var(--mode-glow)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'var(--mode-border)';
                      e.currentTarget.style.color = 'var(--mode-muted)';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="mode-card p-7 flex flex-col gap-5" id="contact-form">
              <div>
                <label className="text-xs font-medium mb-1.5 block" style={{ color: 'var(--mode-muted)' }}>Your Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'var(--mode-primary)'}
                  onBlur={e => e.target.style.borderColor = 'var(--mode-border)'}
                  id="contact-name"
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1.5 block" style={{ color: 'var(--mode-muted)' }}>Email Address</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'var(--mode-primary)'}
                  onBlur={e => e.target.style.borderColor = 'var(--mode-border)'}
                  id="contact-email"
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1.5 block" style={{ color: 'var(--mode-muted)' }}>Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or idea..."
                  required
                  rows={5}
                  style={{ ...inputStyle, resize: 'vertical' }}
                  onFocus={e => e.target.style.borderColor = 'var(--mode-primary)'}
                  onBlur={e => e.target.style.borderColor = 'var(--mode-border)'}
                  id="contact-message"
                />
              </div>

              {/* Status messages */}
              {status === 'success' && (
                <div className="flex items-center gap-2 p-3 rounded-lg text-sm" style={{ background: 'rgba(34,197,94,0.1)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.2)' }}>
                  <CheckCircle size={16} /> Message sent! I'll get back to you soon.
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-2 p-3 rounded-lg text-sm" style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}>
                  <AlertCircle size={16} /> Unable to send. Please email me directly.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary justify-center"
                id="contact-submit"
                style={{ opacity: status === 'loading' ? 0.7 : 1 }}
              >
                {status === 'loading' ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                      <path d="M12 2a10 10 0 0 1 10 10" />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <><Send size={16} /> Send Message</>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
