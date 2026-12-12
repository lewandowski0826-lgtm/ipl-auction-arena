import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AuctionLogo } from '@/components/AuctionLogo';
import { GoldButton } from '@/components/GoldButton';
import { Link, useRouter } from '@/lib/router';

const links = [
  { to: '/create', label: 'Create' },
  { to: '/join', label: 'Join' },
];

export function TopNav() {
  const [open, setOpen] = useState(false);
  const { path } = useRouter();

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-night-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Main navigation">
        <AuctionLogo size="sm" />

        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm font-semibold tracking-wide transition-colors hover:text-white ${
                path.startsWith(l.to) ? 'text-gold-300' : 'text-slate-300'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/create">
            <GoldButton className="!px-5 !py-2.5 text-xs">Host an Auction</GoldButton>
          </Link>
        </div>

        <button
          className="rounded-lg p-2 text-slate-300 transition hover:bg-white/5 hover:text-white md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/5 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
                >
                  {l.label}
                </Link>
              ))}
              <Link to="/create" className="mt-2">
                <GoldButton full className="text-xs">Host an Auction</GoldButton>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
