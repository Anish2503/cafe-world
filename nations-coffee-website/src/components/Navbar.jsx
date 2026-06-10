import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Coffee } from 'lucide-react';
import { useScroll } from '../hooks/useScroll';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

function NavLink({ href, label, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="relative group text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer"
      style={{ color: '#6F4E37', letterSpacing: '0.04em' }}
    >
      {label}
      <span
        className="absolute -bottom-0.5 left-0 h-0.5 rounded-full transition-all duration-300 group-hover:w-full w-0"
        style={{ background: '#D4A574' }}
      />
    </a>
  );
}

export default function Navbar() {
  const { scrolled } = useScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
        style={{
          background: scrolled ? 'rgba(255,251,245,0.92)' : 'rgba(255,251,245,0.75)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: scrolled ? '1px solid rgba(111,78,55,0.12)' : '1px solid transparent',
          boxShadow: scrolled ? '0 4px 20px rgba(111,78,55,0.08)' : 'none',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group cursor-pointer">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{ background: 'linear-gradient(135deg, #6F4E37, #4a3226)' }}
            >
              <Coffee size={18} color="#D4A574" />
            </div>
            <span
              className="font-display font-bold text-lg tracking-wide transition-colors duration-200 group-hover:text-[#6F4E37]"
              style={{ color: '#3d2817', letterSpacing: '0.06em' }}
            >
              NATIONS COFFEE
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-lg text-white cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_20px_rgba(111,78,55,0.35)] active:scale-95"
              style={{ background: 'linear-gradient(135deg, #6F4E37, #4a3226)' }}
            >
              Visit Us
            </a>
            <button
              className="md:hidden p-2 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-[#F5E6D3]"
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X size={22} color="#6F4E37" /> : <Menu size={22} color="#6F4E37" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              className="fixed top-16 left-0 right-0 z-40 md:hidden"
              style={{
                background: 'rgba(255,251,245,0.97)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid rgba(111,78,55,0.12)',
                boxShadow: '0 8px 30px rgba(111,78,55,0.12)',
              }}
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <div className="flex flex-col px-6 py-6 gap-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="flex items-center py-3.5 px-3 rounded-lg text-base font-medium cursor-pointer transition-colors duration-200 hover:bg-[#F5E6D3]"
                    style={{ color: '#6F4E37' }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="mt-3 flex items-center justify-center py-3.5 rounded-lg text-base font-semibold text-white cursor-pointer transition-all duration-200 hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, #6F4E37, #4a3226)' }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.32 }}
                >
                  Visit Us
                </motion.a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
