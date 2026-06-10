import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { useIntersection } from '../hooks/useIntersection';
import { getPhotos } from '../utils/photoLoader';

const photos = getPhotos();

function LightboxModal({ photos, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handle = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handle);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handle);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ background: 'rgba(20,10,5,0.92)', backdropFilter: 'blur(12px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      {/* Image */}
      <motion.div
        className="relative max-w-[90vw] max-h-[90vh]"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
        onClick={e => e.stopPropagation()}
      >
        <img
          src={photos[index].src}
          alt={photos[index].alt}
          className="max-w-[90vw] max-h-[85vh] rounded-xl object-contain shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
          style={{ border: '1px solid rgba(255,255,255,0.08)' }}
        />
        {/* Caption */}
        <div className="absolute bottom-0 left-0 right-0 rounded-b-xl px-6 py-3"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }}>
          <p className="text-white font-medium text-sm">{photos[index].title}</p>
          <p className="text-white/50 text-xs">{index + 1} / {photos.length}</p>
        </div>
      </motion.div>

      {/* Close */}
      <button
        className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 z-10"
        style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}
        onClick={onClose}
        aria-label="Close lightbox"
      >
        <X size={18} color="white" />
      </button>

      {/* Prev */}
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 z-10"
        style={{ background: 'rgba(111,78,55,0.85)', border: '1px solid rgba(212,165,116,0.3)' }}
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label="Previous photo"
      >
        <ChevronLeft size={20} color="white" />
      </button>

      {/* Next */}
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 z-10"
        style={{ background: 'rgba(111,78,55,0.85)', border: '1px solid rgba(212,165,116,0.3)' }}
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label="Next photo"
      >
        <ChevronRight size={20} color="white" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {photos.map((_, i) => (
          <button
            key={i}
            className="rounded-full transition-all duration-300 cursor-pointer"
            style={{
              width: i === index ? 20 : 6,
              height: 6,
              background: i === index ? '#D4A574' : 'rgba(255,255,255,0.3)',
            }}
            onClick={(e) => { e.stopPropagation(); }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function PhotoCard({ photo, index, onClick }) {
  const [ref, visible] = useIntersection();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      className="relative rounded-xl overflow-hidden cursor-pointer group"
      style={{ aspectRatio: '4/3' }}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.95 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onClick(index)}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(index)}
      aria-label={`View ${photo.title}`}
    >
      <motion.img
        src={photo.src}
        alt={photo.alt}
        className="w-full h-full object-cover"
        loading="lazy"
        animate={{ scale: hovered ? 1.08 : 1, filter: hovered ? 'brightness(1.08)' : 'brightness(1)' }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      />

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-2"
        style={{ background: 'linear-gradient(135deg, rgba(61,40,23,0.72), rgba(111,78,55,0.65))' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="w-11 h-11 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(212,165,116,0.3)', border: '1px solid rgba(212,165,116,0.5)' }}
          animate={{ scale: hovered ? 1 : 0.7 }}
          transition={{ duration: 0.3 }}
        >
          <ZoomIn size={18} color="white" />
        </motion.div>
        <p className="text-white font-semibold text-sm text-center px-4">{photo.title}</p>
      </motion.div>

      {/* Index badge */}
      <div
        className="absolute top-3 left-3 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
        style={{ background: 'rgba(111,78,55,0.85)', color: '#D4A574', backdropFilter: 'blur(8px)' }}
      >
        {index + 1}
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [titleRef, titleVisible] = useIntersection();

  const handlePrev = useCallback(() =>
    setLightboxIndex(i => (i - 1 + photos.length) % photos.length), []);
  const handleNext = useCallback(() =>
    setLightboxIndex(i => (i + 1) % photos.length), []);

  return (
    <section id="gallery" className="section-padding relative" style={{ background: '#F5E6D3' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-12">
          <motion.p
            className="text-xs font-semibold tracking-[0.35em] uppercase mb-3"
            style={{ color: '#D4A574' }}
            initial={{ opacity: 0, y: 16 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6 }}
          >
            Visual Journey
          </motion.p>
          <motion.h2
            className="font-serif font-bold mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#3d2817', letterSpacing: '-0.02em' }}
            initial={{ opacity: 0, y: 20 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Captured Moments
          </motion.h2>
          <motion.p
            className="text-base max-w-lg mx-auto"
            style={{ color: '#8B6F47', lineHeight: 1.7 }}
            initial={{ opacity: 0, y: 20 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            A visual journey through Nations Coffee — where every frame tells a story of warmth, craft, and community.
          </motion.p>
        </div>

        {/* Grid — masonry-like with special sizing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {photos.map((photo, i) => (
            <PhotoCard key={photo.id} photo={photo} index={i} onClick={setLightboxIndex} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={titleVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-sm cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_30px_rgba(111,78,55,0.3)] active:scale-95"
            style={{ background: '#6F4E37', color: 'white' }}
          >
            Book Your Visit
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <LightboxModal
            photos={photos}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
