import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export function GlassPanel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`glass-panel rounded-2xl shadow-panel ${className}`}>{children}</div>
  );
}

export function PageShell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`mx-auto w-full max-w-6xl px-4 pb-20 pt-6 sm:px-6 md:pt-10 ${className}`}
    >
      {children}
    </motion.main>
  );
}

export function PageHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <div className="mb-8 text-center md:mb-10">
      <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">{eyebrow}</p>
      <h1 className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">{title}</h1>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400 md:text-base">{subtitle}</p>
    </div>
  );
}
