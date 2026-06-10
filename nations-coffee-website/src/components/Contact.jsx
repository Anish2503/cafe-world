import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, MessageCircle, Send, CheckCircle } from 'lucide-react';
import { useIntersection } from '../hooks/useIntersection';
import { brandInfo } from '../data/contentData';

function FormField({ label, id, type = 'text', rows, value, onChange, error }) {
  const isTextarea = type === 'textarea';
  const inputClass = `w-full bg-transparent pt-5 pb-2 text-base font-sans border-b-2 outline-none transition-all duration-300 placeholder-transparent peer ${
    error ? 'border-red-400' : 'border-[#E8D4B8] focus:border-[#6F4E37]'
  }`;

  return (
    <div className="relative mb-7">
      {isTextarea ? (
        <textarea
          id={id}
          rows={rows || 4}
          className={`${inputClass} resize-none`}
          style={{ color: '#3d2817', background: 'transparent' }}
          placeholder={label}
          value={value}
          onChange={onChange}
          aria-label={label}
          aria-invalid={!!error}
        />
      ) : (
        <input
          id={id}
          type={type}
          className={inputClass}
          style={{ color: '#3d2817', background: 'transparent' }}
          placeholder={label}
          value={value}
          onChange={onChange}
          aria-label={label}
          aria-invalid={!!error}
        />
      )}
      <label
        htmlFor={id}
        className="absolute left-0 top-0 text-xs font-semibold uppercase tracking-wider transition-all duration-300 pointer-events-none"
        style={{ color: error ? '#EF4444' : '#A0826D' }}
      >
        {label}
      </label>
      {error && (
        <motion.p
          className="text-red-400 text-xs mt-1"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

const infoItems = [
  {
    icon: MapPin,
    label: 'Location',
    value: brandInfo.address,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brandInfo.address)}`,
  },
  {
    icon: Clock,
    label: 'Hours',
    value: brandInfo.hours,
    href: null,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: brandInfo.phone,
    href: null,
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [titleRef, titleVisible] = useIntersection();
  const [formRef, formVisible] = useIntersection();
  const [infoRef, infoVisible] = useIntersection();

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  };

  const slideLeft = {
    hidden: { opacity: 0, x: -35 },
    visible: (i) => ({ opacity: 1, x: 0, transition: { duration: 0.7, delay: i * 0.1, ease: [0.34, 1.56, 0.64, 1] } }),
  };
  const slideRight = {
    hidden: { opacity: 0, x: 35 },
    visible: (i) => ({ opacity: 1, x: 0, transition: { duration: 0.7, delay: i * 0.1, ease: [0.34, 1.56, 0.64, 1] } }),
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden" style={{ background: '#F5E6D3' }}>
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-[0.05]"
        style={{ background: 'radial-gradient(circle, #6F4E37 0%, transparent 70%)', transform: 'translate(30%, 30%)' }} />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-14">
          <motion.p
            className="text-xs font-semibold tracking-[0.35em] uppercase mb-3"
            style={{ color: '#D4A574' }}
            initial={{ opacity: 0, y: 16 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          >
            Get In Touch
          </motion.p>
          <motion.h2
            className="font-serif font-bold"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#3d2817', letterSpacing: '-0.02em' }}
            initial={{ opacity: 0, y: 20 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.1 }}
          >
            Let's Connect
          </motion.h2>
          <motion.p
            className="mt-3 text-base"
            style={{ color: '#8B6F47' }}
            initial={{ opacity: 0, y: 20 }}
            animate={titleVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
          >
            We'd love to hear from you
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Form */}
          <motion.div
            ref={formRef}
            initial="hidden"
            animate={formVisible ? 'visible' : 'hidden'}
            variants={slideLeft}
            custom={0}
          >
            <h3 className="font-serif font-bold text-2xl mb-8" style={{ color: '#3d2817' }}>
              Send us a Message
            </h3>

            {submitted ? (
              <motion.div
                className="flex flex-col items-center justify-center py-16 text-center gap-4 rounded-2xl"
                style={{ background: 'white', border: '1px solid #E8D4B8' }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ ease: [0.34, 1.56, 0.64, 1] }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  <CheckCircle size={56} color="#6F4E37" />
                </motion.div>
                <h4 className="font-serif font-bold text-xl" style={{ color: '#3d2817' }}>Message Sent!</h4>
                <p className="text-sm max-w-xs" style={{ color: '#8B6F47' }}>
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  className="mt-2 text-sm font-semibold cursor-pointer transition-colors duration-200 hover:opacity-70"
                  style={{ color: '#6F4E37' }}
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <FormField
                  label="Your Name" id="name" type="text"
                  value={form.name} onChange={e => { setForm({ ...form, name: e.target.value }); setErrors(er => ({ ...er, name: '' })); }}
                  error={errors.name}
                />
                <FormField
                  label="Email Address" id="email" type="email"
                  value={form.email} onChange={e => { setForm({ ...form, email: e.target.value }); setErrors(er => ({ ...er, email: '' })); }}
                  error={errors.email}
                />
                <FormField
                  label="Your Message" id="message" type="textarea" rows={4}
                  value={form.message} onChange={e => { setForm({ ...form, message: e.target.value }); setErrors(er => ({ ...er, message: '' })); }}
                  error={errors.message}
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-lg font-semibold text-base text-white cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_12px_30px_rgba(111,78,55,0.4)] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                  style={{ background: 'linear-gradient(135deg, #6F4E37, #4a3226)' }}
                >
                  {submitting ? (
                    <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending...</>
                  ) : (
                    <><Send size={16} />Send Message</>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Info */}
          <div ref={infoRef}>
            <motion.h3
              className="font-serif font-bold text-2xl mb-8"
              style={{ color: '#3d2817' }}
              initial="hidden"
              animate={infoVisible ? 'visible' : 'hidden'}
              variants={slideRight}
              custom={0}
            >
              Contact Information
            </motion.h3>

            <div className="flex flex-col gap-4 mb-10">
              {infoItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial="hidden"
                  animate={infoVisible ? 'visible' : 'hidden'}
                  variants={slideRight}
                  custom={i + 1}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 p-5 rounded-xl cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(111,78,55,0.12)]"
                      style={{ background: 'white', border: '1px solid #E8D4B8' }}
                    >
                      <InfoContent icon={item.icon} label={item.label} value={item.value} />
                    </a>
                  ) : (
                    <div
                      className="flex items-start gap-4 p-5 rounded-xl"
                      style={{ background: 'white', border: '1px solid #E8D4B8' }}
                    >
                      <InfoContent icon={item.icon} label={item.label} value={item.value} />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <motion.a
              href={brandInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl font-semibold text-base text-white cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_12px_30px_rgba(37,211,102,0.35)] active:scale-95 animate-pulse-soft"
              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
              initial="hidden"
              animate={infoVisible ? 'visible' : 'hidden'}
              variants={slideRight}
              custom={4}
            >
              <WhatsAppIcon />
              Message us on WhatsApp
            </motion.a>

            <motion.p
              className="text-center text-xs mt-3"
              style={{ color: '#A0826D' }}
              initial="hidden"
              animate={infoVisible ? 'visible' : 'hidden'}
              variants={slideRight}
              custom={5}
            >
              Usually replies within a few minutes
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoContent({ icon: Icon, label, value }) {
  return (
    <>
      <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center mt-0.5"
        style={{ background: '#F5E6D3' }}>
        <Icon size={18} color="#6F4E37" />
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-widest font-semibold mb-1" style={{ color: '#A0826D' }}>{label}</p>
        <p className="text-sm leading-relaxed" style={{ color: '#3d2817' }}>{value}</p>
      </div>
    </>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.464 3.488" />
    </svg>
  );
}
