import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BEAN_COUNT = 12;

function CoffeeBean({ style }) {
  return (
    <motion.div
      className="absolute"
      style={style}
      initial={{ y: -80, rotate: 0, opacity: 0 }}
      animate={{ y: 180, rotate: 540, opacity: [0, 1, 1, 0] }}
      transition={{ duration: style.duration, delay: style.delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <svg width="28" height="18" viewBox="0 0 28 18" fill="none">
        <ellipse cx="14" cy="9" rx="13" ry="8" fill="#6F4E37" />
        <ellipse cx="14" cy="9" rx="13" ry="8" fill="url(#beanGrad)" />
        <path d="M14 2 Q18 9 14 16 Q10 9 14 2Z" fill="#4a3226" opacity="0.6" />
        <defs>
          <radialGradient id="beanGrad" cx="35%" cy="35%">
            <stop offset="0%" stopColor="#B8956A" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#3d2817" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

function SteamCup({ progress }) {
  return (
    <div className="relative w-56 h-56 flex items-center justify-center">
      {/* Saucer */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-5 bg-gradient-to-b from-gray-100 to-gray-200 rounded-full"
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }} />

      {/* Cup body */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-36 overflow-hidden"
        style={{
          height: '96px',
          background: 'linear-gradient(145deg, #ffffff 0%, #f0f0f0 100%)',
          borderRadius: '8px 8px 20px 20px',
          boxShadow: '2px 2px 8px rgba(0,0,0,0.1), -2px -2px 8px rgba(255,255,255,0.9), inset 0 2px 4px rgba(0,0,0,0.05)',
        }}>
        {/* Liquid fill */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden"
          style={{ height: `${progress * 0.85 * 100}%`, transition: 'height 0.4s ease' }}>
          <div className="w-full h-full"
            style={{ background: 'linear-gradient(180deg, #8B6F47 0%, #6F4E37 40%, #4a3226 100%)' }}>
            {/* Swirl effect */}
            {progress > 0.3 && (
              <motion.div
                className="absolute top-0 left-0 right-0 h-3 rounded-full opacity-40"
                style={{ background: 'linear-gradient(90deg, transparent, #D4A574, transparent)' }}
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              />
            )}
          </div>
        </div>

        {/* Latte art (appears when nearly full) */}
        {progress > 0.75 && (
          <motion.div
            className="absolute top-2 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <svg width="80" height="50" viewBox="0 0 80 50">
              <motion.path
                d="M40 45 C30 40 15 30 20 18 C25 8 40 6 40 6 C40 6 55 8 60 18 C65 30 50 40 40 45Z"
                fill="none"
                stroke="#D4A574"
                strokeWidth="1.5"
                strokeDasharray="200"
                initial={{ strokeDashoffset: 200 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              />
              <motion.path
                d="M40 38 C33 34 24 26 27 18 C30 11 40 9 40 9 C40 9 50 11 53 18 C56 26 47 34 40 38Z"
                fill="rgba(212,165,116,0.25)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              />
              <motion.path
                d="M40 30 C37 28 32 23 34 18 C36 14 40 13 40 13 C40 13 44 14 46 18 C48 23 43 28 40 30Z"
                fill="rgba(212,165,116,0.3)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.0 }}
              />
            </svg>
          </motion.div>
        )}
      </div>

      {/* Cup handle */}
      <div className="absolute right-5 bottom-9 w-8 h-10 border-[5px] border-gray-200 rounded-full"
        style={{ borderLeft: 'none', boxShadow: 'inset 1px 0 3px rgba(0,0,0,0.05)' }} />

      {/* Steam lines */}
      {progress > 0.5 && [0, 1, 2].map(i => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: '3px',
            height: '22px',
            background: 'linear-gradient(to top, rgba(255,255,255,0.8), transparent)',
            left: `${38 + i * 12}%`,
            bottom: '103px',
          }}
          animate={{ y: [0, -30], opacity: [0.6, 0], scaleX: [1, 1.5] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.4, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

export default function LoadingAnimation({ onComplete }) {
  const [phase, setPhase] = useState('beans'); // beans -> pour -> done
  const [liquidProgress, setLiquidProgress] = useState(0);
  const [show, setShow] = useState(true);
  const progressRef = useRef(null);

  const beans = Array.from({ length: BEAN_COUNT }, (_, i) => ({
    left: `${8 + (i % 6) * 15}%`,
    delay: i * 0.15,
    duration: 1.2 + (i % 3) * 0.2,
  }));

  useEffect(() => {
    // Phase 1: Beans fall for 2s
    const t1 = setTimeout(() => setPhase('pour'), 2000);

    // Phase 2: Liquid pours for 3s
    const t2 = setTimeout(() => {
      let prog = 0;
      progressRef.current = setInterval(() => {
        prog += 0.015;
        setLiquidProgress(Math.min(prog, 1));
        if (prog >= 1) clearInterval(progressRef.current);
      }, 45);
    }, 2000);

    // Phase 3: Hold then fade out
    const t3 = setTimeout(() => {
      setPhase('done');
      setTimeout(() => {
        setShow(false);
        onComplete?.();
      }, 700);
    }, 7200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearInterval(progressRef.current);
    };
  }, [onComplete]);

  const progressPct = Math.round(liquidProgress * 100);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{ background: 'linear-gradient(145deg, #3d2817 0%, #4a3226 40%, #6F4E37 100%)' }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        >
          {/* Ambient glow */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10"
              style={{ background: 'radial-gradient(circle, #D4A574 0%, transparent 70%)' }} />
          </div>

          {/* Beans phase */}
          <AnimatePresence>
            {phase === 'beans' && (
              <motion.div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                exit={{ opacity: 0 }}
              >
                {beans.map((b, i) => (
                  <CoffeeBean key={i} style={b} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Cup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative z-10"
          >
            <SteamCup progress={liquidProgress} />
          </motion.div>

          {/* Brand name */}
          <motion.div
            className="mt-8 text-center z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.2 }}
          >
            <h1 className="text-3xl font-display font-bold text-white tracking-widest mb-1">
              NATIONS COFFEE
            </h1>
            <motion.p
              className="text-sm tracking-[0.3em] uppercase"
              style={{ color: '#D4A574' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.6 }}
            >
              Where Every Cup Tells a Story
            </motion.p>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            className="mt-8 w-48 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4 }}
          >
            <div className="h-0.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.15)' }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, #D4A574, #B8956A)', width: `${progressPct}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <p className="text-center mt-2 text-xs" style={{ color: 'rgba(255,255,255,0.4)', letterSpacing: '0.2em' }}>
              {progressPct < 100 ? 'BREWING...' : 'READY'}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
