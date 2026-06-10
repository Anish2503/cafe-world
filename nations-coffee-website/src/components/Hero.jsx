import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 3 + Math.random() * 5,
  duration: 4 + Math.random() * 5,
  delay: Math.random() * 4,
}));

function Particle({ x, y, size, duration, delay }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: 'rgba(212,165,116,0.35)',
      }}
      animate={{
        y: [0, -25, 0],
        x: [0, 8, -4, 0],
        opacity: [0.3, 0.7, 0.3],
        scale: [1, 1.3, 1],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

const words = ['Nations', 'Coffee'];

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const handleMouse = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 10,
      });
    };
    const el = heroRef.current;
    el?.addEventListener('mousemove', handleMouse);
    return () => el?.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(145deg, #3d2817 0%, #4a3226 35%, #6F4E37 65%, #8B6F47 100%)' }}
    >
      {/* Background noise texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")` }} />

      {/* Ambient glow circles */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, rgba(212,165,116,0.12) 0%, transparent 70%)',
          top: '50%',
          left: '50%',
        }}
        animate={{ x: mousePos.x * 3, y: mousePos.y * 3 }}
        transition={{ type: 'spring', stiffness: 60, damping: 20 }}
        initial={{ x: '-50%', y: '-50%' }}
      />

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {PARTICLES.map(p => <Particle key={p.id} {...p} />)}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <motion.p
          className="text-xs font-medium tracking-[0.4em] uppercase mb-6"
          style={{ color: '#D4A574' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Premium Coffee Experience · Ranchi, Jharkhand
        </motion.p>

        {/* Main heading — each word animated */}
        <h1 className="mb-4" style={{ lineHeight: 1.08 }}>
          {words.map((word, wi) => (
            <motion.span
              key={word}
              className="block font-display font-bold text-white"
              style={{
                fontSize: 'clamp(3.5rem, 10vw, 7.5rem)',
                letterSpacing: '-0.03em',
                textShadow: '0 4px 40px rgba(0,0,0,0.3)',
              }}
              initial={{ opacity: 0, y: 60, rotateX: -30 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.9, delay: 0.3 + wi * 0.18, ease: [0.34, 1.56, 0.64, 1] }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Decorative line */}
        <motion.div
          className="mx-auto mb-7"
          style={{ height: 2, background: 'linear-gradient(90deg, transparent, #D4A574, transparent)' }}
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 200, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        />

        {/* Tagline */}
        <motion.p
          className="font-serif text-xl md:text-2xl mb-10 max-w-xl mx-auto"
          style={{ color: 'rgba(232,212,184,0.9)', lineHeight: 1.5, fontStyle: 'italic' }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
        >
          Where Every Cup Tells a Story
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-wrap gap-4 justify-center"
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <a
            href="#about"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-base cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0_12px_32px_rgba(212,165,116,0.45)] active:scale-95"
            style={{ background: 'linear-gradient(135deg, #D4A574, #B8956A)', color: '#3d2817' }}
          >
            Explore Our Story
          </a>
          <a
            href="#gallery"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-base cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/20 active:scale-95"
            style={{ border: '2px solid rgba(212,165,116,0.6)', color: '#F5E6D3', background: 'transparent' }}
          >
            View Gallery
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="mt-14 flex flex-wrap justify-center gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          {[
            { label: 'Est.', value: '2020' },
            { label: 'Happy Customers', value: '10K+' },
            { label: 'Specialty Drinks', value: '30+' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-display font-bold text-2xl" style={{ color: '#D4A574' }}>{s.value}</div>
              <div className="text-xs tracking-widest uppercase mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* SVG Coffee cup illustration */}
      <motion.div
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 0.18, x: 0 }}
        transition={{ duration: 1.2, delay: 0.6 }}
        style={{ animation: 'float 4s ease-in-out infinite' }}
      >
        <svg width="200" height="240" viewBox="0 0 200 240" fill="none">
          <ellipse cx="100" cy="220" rx="70" ry="14" fill="#D4A574" opacity="0.5" />
          <rect x="30" y="60" width="140" height="150" rx="20" fill="#D4A574" />
          <rect x="45" y="75" width="110" height="120" rx="12" fill="#B8956A" />
          <rect x="45" y="75" width="110" height="60" rx="12" fill="#8B6F47" />
          <ellipse cx="100" cy="75" rx="55" ry="12" fill="#D4A574" />
          <path d="M170 100 Q195 115 195 135 Q195 155 170 155" stroke="#D4A574" strokeWidth="12" strokeLinecap="round" fill="none" />
          {/* Steam */}
          <path d="M70 55 Q75 40 70 25" stroke="#D4A574" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
          <path d="M100 50 Q105 32 100 18" stroke="#D4A574" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
          <path d="M130 55 Q135 40 130 25" stroke="#D4A574" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7" />
        </svg>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer group"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: 'rgba(212,165,116,0.7)' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} color="rgba(212,165,116,0.7)" />
        </motion.div>
      </motion.a>
    </section>
  );
}
