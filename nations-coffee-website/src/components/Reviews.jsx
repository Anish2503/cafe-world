import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { useIntersection } from '../hooks/useIntersection';
import { reviews } from '../data/reviewsData';

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.07, duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <Star
            size={17}
            fill={i < rating ? '#D4A574' : 'transparent'}
            color={i < rating ? '#D4A574' : '#E8D4B8'}
            strokeWidth={1.5}
          />
        </motion.div>
      ))}
    </div>
  );
}

function ReviewCard({ review, direction }) {
  return (
    <motion.div
      key={review.id}
      className="relative rounded-2xl p-8 md:p-10"
      style={{
        background: 'white',
        border: '1px solid #E8D4B8',
        borderLeft: '4px solid #D4A574',
        boxShadow: '0 12px 40px rgba(111,78,55,0.1)',
      }}
      initial={{ opacity: 0, x: direction > 0 ? 60 : -60, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: direction > 0 ? -60 : 60, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
    >
      {/* Large quote mark */}
      <div className="absolute top-6 right-8 opacity-10">
        <Quote size={56} color="#6F4E37" />
      </div>

      <div className="mb-4">
        <StarRating rating={review.rating} />
      </div>

      <blockquote
        className="font-serif text-lg md:text-xl mb-6 relative z-10"
        style={{ color: '#4a3226', lineHeight: 1.75, fontStyle: 'italic' }}
      >
        "{review.text}"
      </blockquote>

      <div className="flex items-center gap-4 pt-4" style={{ borderTop: '1px solid #F5E6D3' }}>
        {/* Avatar placeholder */}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #D4A574, #B8956A)', color: 'white' }}
        >
          {review.name[0]}
        </div>
        <div>
          <p className="font-semibold text-sm" style={{ color: '#3d2817' }}>{review.name}</p>
          <p className="text-xs mt-0.5" style={{ color: '#A0826D' }}>{review.role}</p>
        </div>
        {/* Verified badge */}
        <div
          className="ml-auto text-xs px-3 py-1.5 rounded-full font-medium"
          style={{ background: '#F5E6D3', color: '#6F4E37' }}
        >
          ✓ Verified
        </div>
      </div>
    </motion.div>
  );
}

export default function Reviews() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const autoRef = useRef(null);
  const [titleRef, titleVisible] = useIntersection();

  const goTo = (idx, dir) => {
    setDirection(dir);
    setCurrent(idx);
  };

  const goPrev = () => goTo((current - 1 + reviews.length) % reviews.length, -1);
  const goNext = () => goTo((current + 1) % reviews.length, 1);

  useEffect(() => {
    if (paused) return;
    autoRef.current = setInterval(() => {
      setDirection(1);
      setCurrent(c => (c + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(autoRef.current);
  }, [paused, current]);

  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <section id="reviews" className="section-padding relative overflow-hidden" style={{ background: '#FFFBF5' }}>
      {/* Background circle decoration */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none opacity-[0.04]"
        style={{ background: 'radial-gradient(circle, #6F4E37 0%, transparent 70%)', transform: 'translate(-40%, -50%)' }} />

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-12">
          <motion.p
            className="text-xs font-semibold tracking-[0.35em] uppercase mb-3"
            style={{ color: '#D4A574' }}
            initial={{ opacity: 0, y: 16 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6 }}
          >
            Testimonials
          </motion.p>
          <motion.h2
            className="font-serif font-bold mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#3d2817', letterSpacing: '-0.02em' }}
            initial={{ opacity: 0, y: 20 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            What Our Guests Say
          </motion.h2>
          <motion.p
            className="text-base max-w-lg mx-auto"
            style={{ color: '#8B6F47', lineHeight: 1.7 }}
            initial={{ opacity: 0, y: 20 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Real stories from our coffee community
          </motion.p>

          {/* Rating summary */}
          <motion.div
            className="inline-flex items-center gap-3 mt-5 px-5 py-3 rounded-full"
            style={{ background: '#F5E6D3', border: '1px solid #E8D4B8' }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={titleVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="#D4A574" color="#D4A574" />)}
            </div>
            <span className="font-bold text-sm" style={{ color: '#3d2817' }}>{avgRating}</span>
            <span className="text-xs" style={{ color: '#A0826D' }}>({reviews.length} reviews)</span>
          </motion.div>
        </div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <ReviewCard key={current} review={reviews[current]} direction={direction} />
          </AnimatePresence>

          {/* Nav buttons */}
          <button
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 shadow-coffee hidden sm:flex"
            style={{ background: '#6F4E37', border: '2px solid rgba(212,165,116,0.3)' }}
            onClick={goPrev}
            aria-label="Previous review"
          >
            <ChevronLeft size={18} color="white" />
          </button>
          <button
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 shadow-coffee hidden sm:flex"
            style={{ background: '#6F4E37', border: '2px solid rgba(212,165,116,0.3)' }}
            onClick={goNext}
            aria-label="Next review"
          >
            <ChevronRight size={18} color="white" />
          </button>
        </div>

        {/* Dot indicators + mobile nav */}
        <div className="flex items-center justify-center gap-4 mt-7">
          <button className="sm:hidden p-1.5 cursor-pointer" onClick={goPrev} aria-label="Previous">
            <ChevronLeft size={20} color="#6F4E37" />
          </button>
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                className="rounded-full cursor-pointer transition-all duration-300"
                style={{
                  width: i === current ? 24 : 7,
                  height: 7,
                  background: i === current ? '#D4A574' : '#E8D4B8',
                }}
                onClick={() => goTo(i, i > current ? 1 : -1)}
                aria-label={`Go to review ${i + 1}`}
              />
            ))}
          </div>
          <button className="sm:hidden p-1.5 cursor-pointer" onClick={goNext} aria-label="Next">
            <ChevronRight size={20} color="#6F4E37" />
          </button>
        </div>
      </div>
    </section>
  );
}
