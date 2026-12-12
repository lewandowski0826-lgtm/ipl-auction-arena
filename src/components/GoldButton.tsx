import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { motion } from 'framer-motion';

type GoldButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onDragStart' | 'onDrag' | 'onDragEnd' | 'onAnimationStart'
> & {
  children: ReactNode;
  variant?: 'gold' | 'outline' | 'ghost';
  full?: boolean;
};

export function GoldButton({ children, variant = 'gold', full = false, className = '', ...rest }: GoldButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-display text-sm font-bold uppercase tracking-wider transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-night-950 disabled:cursor-not-allowed disabled:opacity-40';
  const variants: Record<string, string> = {
    gold:
      'bg-gradient-to-b from-gold-300 to-gold-500 text-night-950 shadow-gold-glow hover:from-gold-200 hover:to-gold-400 hover:-translate-y-0.5 active:translate-y-0',
    outline:
      'border border-gold-500/40 bg-gold-500/5 text-gold-300 hover:border-gold-400/70 hover:bg-gold-500/15 hover:-translate-y-0.5',
    ghost: 'text-slate-300 hover:bg-white/5 hover:text-white',
  };
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variants[variant]} ${full ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
