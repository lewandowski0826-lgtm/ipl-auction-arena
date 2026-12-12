import { Swords, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatPurse } from '@/data/mock';
import type { Player } from '@/data/players';

function initials(name: string): string {
  return name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase();
}

export function PlayerSpotlight({ player, currentBidLakh }: { player: Player; currentBidLakh: number | null }) {
  return (
    <motion.div
      key={player.id}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-2xl glass-panel p-5 md:p-7"
    >
      <div
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full blur-[90px]"
        style={{ backgroundColor: `hsl(${player.portraitHue} 70% 55% / 0.18)` }}
        aria-hidden
      />
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
        {/* Portrait placeholder */}
        <div className="relative mx-auto shrink-0 sm:mx-0">
          <div
            className="flex h-32 w-32 items-center justify-center rounded-2xl border text-4xl font-display font-extrabold text-night-950 shadow-panel md:h-40 md:w-40 md:text-5xl"
            style={{
              background: `linear-gradient(150deg, hsl(${player.portraitHue} 75% 62%), hsl(${player.portraitHue} 70% 40%))`,
            }}
            aria-hidden
          >
            {initials(player.name)}
          </div>
          <span className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/20" />
        </div>

        <div className="min-w-0 flex-1 text-center sm:text-left">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-400">
            {player.overseas ? 'Overseas' : 'Indian'} · {player.role}
          </p>
          <h2 className="mt-1 truncate font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            {player.name}
          </h2>
          <p className="mt-1 text-sm text-slate-400">{player.country}</p>

          <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300">
              <Swords className="h-3.5 w-3.5 text-gold-400" /> {player.battingStyle}
            </span>
            {player.bowlingStyle && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300">
                <Target className="h-3.5 w-3.5 text-teal-300" /> {player.bowlingStyle}
              </span>
            )}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 md:grid-cols-5">
            <Stat label="Base" value={formatPurse(player.basePriceLakh)} />
            <Stat label="Mts" value={String(player.stats.matches)} />
            <Stat label={player.stats.runs > 0 ? 'Runs' : 'Wkts'} value={String(player.stats.runs > 0 ? player.stats.runs : player.stats.wickets)} />
            <Stat label={player.stats.runs > 0 ? 'S/R' : 'Econ'} value={String(player.stats.runs > 0 ? player.stats.strikeRate : player.stats.economy)} />
            <Stat label={currentBidLakh !== null ? 'Top bid' : 'Avg'} value={currentBidLakh !== null ? formatPurse(currentBidLakh) : String(player.stats.average)} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/[0.03] px-2 py-2 text-center">
      <p className="font-mono text-[9px] font-semibold uppercase tracking-widest text-slate-500">{label}</p>
      <p className="mt-0.5 font-display text-sm font-bold text-white md:text-base">{value}</p>
    </div>
  );
}
