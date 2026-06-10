import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Award } from 'lucide-react';
import { useIntersection } from '../hooks/useIntersection';
import { brandInfo } from '../data/contentData';

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: (i) => ({ opacity: 1, x: 0, transition: { duration: 0.75, delay: i * 0.12, ease: [0.34, 1.56, 0.64, 1] } }),
};
const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.34, 1.56, 0.64, 1] } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease: [0.34, 1.56, 0.64, 1] } }),
};

const infoCards = [
  { icon: MapPin, label: 'Location', value: 'Kanka, Ranchi, Jharkhand' },
  { icon: Clock, label: 'Hours', value: 'Open · Closes 10 PM' },
  { icon: Phone, label: 'Contact', value: 'Call for Reservations' },
];

export default function About() {
  const [titleRef, titleVisible] = useIntersection();
  const [textRef, textVisible] = useIntersection();
  const [imgRef, imgVisible] = useIntersection();
  const [cardsRef, cardsVisible] = useIntersection();

  return (
    <section id="about" className="section-padding relative overflow-hidden" style={{ background: '#FFFBF5' }}>
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-[0.04]"
        style={{ background: 'radial-gradient(circle, #6F4E37 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <motion.p
          ref={titleRef}
          className="text-xs font-semibold tracking-[0.35em] uppercase mb-3"
          style={{ color: '#D4A574' }}
          initial="hidden"
          animate={titleVisible ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={0}
        >
          Our Story
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Text content */}
          <div ref={textRef}>
            <motion.h2
              className="font-serif font-bold mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#3d2817', letterSpacing: '-0.02em' }}
              initial="hidden"
              animate={textVisible ? 'visible' : 'hidden'}
              variants={fadeLeft}
              custom={0}
            >
              Crafted With{' '}
              <span className="gradient-text">Passion</span>
            </motion.h2>

            {brandInfo.about.map((para, i) => (
              <motion.p
                key={i}
                className="mb-5 leading-relaxed text-base"
                style={{ color: '#6B4F38', lineHeight: 1.8 }}
                initial="hidden"
                animate={textVisible ? 'visible' : 'hidden'}
                variants={fadeLeft}
                custom={i + 1}
              >
                {para}
              </motion.p>
            ))}

            {/* Info cards */}
            <div ref={cardsRef} className="mt-8 flex flex-col gap-3">
              {infoCards.map((card, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-4 p-4 rounded-xl cursor-default transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(111,78,55,0.12)]"
                  style={{
                    background: '#F5E6D3',
                    borderLeft: '3px solid #D4A574',
                  }}
                  initial="hidden"
                  animate={cardsVisible ? 'visible' : 'hidden'}
                  variants={fadeUp}
                  custom={i}
                >
                  <div className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center mt-0.5"
                    style={{ background: 'rgba(111,78,55,0.1)' }}>
                    <card.icon size={17} color="#6F4E37" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-semibold mb-0.5" style={{ color: '#A0826D' }}>
                      {card.label}
                    </p>
                    <p className="text-sm font-medium" style={{ color: '#3d2817' }}>{card.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — Image */}
          <motion.div
            ref={imgRef}
            className="relative"
            initial="hidden"
            animate={imgVisible ? 'visible' : 'hidden'}
            variants={fadeRight}
          >
            {/* Main image */}
            <div
              className="relative rounded-2xl overflow-hidden shadow-coffee-lg transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_25px_50px_rgba(111,78,55,0.35)]"
              style={{ aspectRatio: '4/3' }}
            >
              <img
                src="/photos/photo1.webp"
                alt="Nations Coffee interior"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 opacity-20"
                style={{ background: 'linear-gradient(135deg, #3d2817 0%, transparent 60%)' }} />
            </div>

            {/* Float decoration image */}
            <motion.div
              className="absolute -bottom-6 -left-6 w-32 h-32 rounded-xl overflow-hidden shadow-coffee hidden sm:block"
              style={{ border: '3px solid #FFFBF5' }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img src="/photos/photo2.webp" alt="Nations Coffee detail" className="w-full h-full object-cover" loading="lazy" />
            </motion.div>

            {/* Price badge */}
            <motion.div
              className="absolute -right-4 top-8 hidden sm:flex flex-col items-center justify-center text-center rounded-xl px-5 py-4 shadow-coffee"
              style={{ background: 'linear-gradient(135deg, #6F4E37, #4a3226)', minWidth: '140px' }}
              initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
              animate={imgVisible ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.7, rotate: -6 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <Award size={18} color="#D4A574" className="mb-1" />
              <p className="text-[10px] uppercase tracking-widest text-white/70 mb-0.5">Price Range</p>
              <p className="text-sm font-bold text-white leading-tight">₹200–400</p>
              <p className="text-[10px] text-white/60">per person</p>
            </motion.div>

            {/* Decorative ring */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full border-2 border-dashed opacity-20 pointer-events-none animate-[rotateSlow_12s_linear_infinite]"
              style={{ borderColor: '#D4A574' }} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
