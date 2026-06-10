import { clsx } from 'clsx';

export function Button({ children, variant = 'primary', size = 'md', className, onClick, href, ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 font-sans font-semibold rounded-lg cursor-pointer transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2';

  const variants = {
    primary: 'bg-[#6F4E37] text-white hover:bg-[#4a3226] hover:shadow-[0_10px_30px_rgba(111,78,55,0.4)] hover:scale-105 active:scale-95',
    secondary: 'bg-[#D4A574] text-[#3d2817] hover:bg-[#B8956A] hover:shadow-[0_10px_30px_rgba(212,165,116,0.4)] hover:scale-105 active:scale-95',
    outline: 'border-2 border-[#6F4E37] text-[#6F4E37] hover:bg-[#6F4E37] hover:text-white hover:scale-105 active:scale-95',
    ghost: 'text-[#6F4E37] hover:bg-[#F5E6D3] hover:scale-105 active:scale-95',
    whatsapp: 'bg-[#25D366] text-white hover:brightness-110 hover:shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-105 active:scale-95',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const classes = clsx(base, variants[variant], sizes[size], className);

  if (href) {
    return <a href={href} className={classes} {...props}>{children}</a>;
  }

  return <button className={classes} onClick={onClick} {...props}>{children}</button>;
}
