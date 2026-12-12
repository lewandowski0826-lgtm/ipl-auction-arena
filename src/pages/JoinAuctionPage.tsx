import { useState } from 'react';
import { ArrowRight, Keyboard, LogIn, Ticket } from 'lucide-react';
import { motion } from 'framer-motion';
import { GlassPanel, PageHeading, PageShell } from '@/components/GlassPanel';
import { GoldButton } from '@/components/GoldButton';
import { TopNav } from '@/components/TopNav';
import { Link, useRouter } from '@/lib/router';

export function JoinAuctionPage() {
  const { navigate } = useRouter();
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);

  const formatted = code.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  const ready = formatted.length === 6 && name.trim().length >= 2;

  const join = () => {
    if (!ready) {
      setError(
        formatted.length < 6
          ? 'Enter the full 6-character room code from your host.'
          : 'Enter your manager name (2+ characters).'
      );
      return;
    }
    setError(null);
    // MOCK: room codes are not checked against any backend yet.
    navigate(`/room/${formatted}`);
  };

  return (
    <div className="min-h-screen">
      <TopNav />
      <PageShell className="max-w-lg">
        <PageHeading
          eyebrow="Join"
          title="Enter the Arena"
          subtitle="Got a room code from your host? Drop it in, pick your manager name and take your seat."
        />

        <GlassPanel className="p-6 md:p-8">
          <div className="space-y-5">
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                <Ticket className="h-3.5 w-3.5 text-gold-400" /> Room code
              </span>
              <div className="relative">
                <input
                  value={formatted}
                  onChange={(e) => {
                    setCode(e.target.value);
                    setError(null);
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && join()}
                  placeholder="ABC123"
                  aria-label="Room code"
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full rounded-xl border border-white/10 bg-night-900/70 px-4 py-4 text-center font-mono text-2xl font-bold uppercase tracking-[0.4em] text-gold-300 placeholder:text-slate-700 focus:border-gold-500/60 focus:outline-none"
                />
              </div>
              <span className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-500">
                <Keyboard className="h-3 w-3" /> 6 characters, shared by your host
              </span>
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                <LogIn className="h-3.5 w-3.5 text-gold-400" /> Manager name
              </span>
              <input
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError(null);
                }}
                onKeyDown={(e) => e.key === 'Enter' && join()}
                placeholder="e.g. Priya"
                aria-label="Manager name"
                maxLength={18}
                className="w-full rounded-xl border border-white/10 bg-night-900/70 px-4 py-3.5 text-base text-white placeholder:text-slate-600 focus:border-gold-500/60 focus:outline-none"
              />
            </label>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-300"
              >
                {error}
              </motion.p>
            )}

            <GoldButton full onClick={join}>
              Take My Seat
              <ArrowRight className="h-4 w-4" />
            </GoldButton>
          </div>
        </GlassPanel>

        <p className="mt-6 text-center text-sm text-slate-500">
          Hosting instead?{' '}
          <Link to="/create" className="font-semibold text-gold-300 underline-offset-4 hover:underline">
            Create an auction
          </Link>
        </p>
        <p className="mt-2 text-center font-mono text-[11px] uppercase tracking-widest text-slate-600">
          Preview build · rooms are mock data
        </p>
      </PageShell>
    </div>
  );
}
