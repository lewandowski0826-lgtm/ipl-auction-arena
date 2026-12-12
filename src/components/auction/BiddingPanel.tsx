import { Gavel, Hourglass, Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { formatPurse } from '@/data/mock';
import { BID_INCREMENTS } from '@/lib/useAuctionRoom';
import type { AuctionPlayerState, FranchiseState } from '@/types/auctionRoom';
import { GoldButton } from '@/components/GoldButton';

const TIMER_SECONDS = 20;

interface BiddingPanelProps {
  entry: AuctionPlayerState;
  franchises: FranchiseState[];
  incrementLakh: number;
  paused: boolean;
  onSetIncrement: (lakh: number) => void;
  onBid: (franchiseId: string) => void;
  onPauseToggle: () => void;
  /** Demo device role: which franchise this browser pretends to manage. */
  demoFranchiseId: string | null;
}

function useCountdown(resetKey: string | null, frozen: boolean) {
  const [secondsLeft, setSecondsLeft] = useState(TIMER_SECONDS);
  useEffect(() => {
    setSecondsLeft(TIMER_SECONDS);
  }, [resetKey]);
  useEffect(() => {
    if (frozen) return;
    const id = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [frozen, resetKey]);
  return secondsLeft;
}

export function BiddingPanel({
  entry, franchises, incrementLakh, paused, onSetIncrement, onBid, onPauseToggle, demoFranchiseId,
}: BiddingPanelProps) {
  const { player, phase, currentBidLakh, leadingFranchiseId } = entry;
  const leader = franchises.find((f) => f.franchise.id === leadingFranchiseId);
  const secondsLeft = useCountdown(`${player.id}-${currentBidLakh ?? 'base'}`, paused || phase !== 'on-block');
  const urgent = secondsLeft <= 5 && phase === 'on-block';

  const demo = franchises.find((f) => f.franchise.id === demoFranchiseId);
  const nextBid = (currentBidLakh ?? player.basePriceLakh - incrementLakh) + incrementLakh;

  return (
    <div className="relative overflow-hidden rounded-2xl glass-panel p-5 md:p-6">
      {/* SOLD / UNSOLD STATE */}
      <AnimatePresence>
        {phase !== 'on-block' && phase !== 'available' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-night-950/92 backdrop-blur-sm ${
              phase === 'sold' ? 'bg-emerald-950/60' : ''
            }`}
          >
            <motion.p
              initial={{ scale: 1.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 16 }}
              className={`font-display text-5xl font-extrabold tracking-widest md:text-6xl ${
                phase === 'sold' ? 'text-emerald-400' : 'text-slate-500'
              }`}
            >
              {phase === 'sold' ? 'SOLD!' : 'UNSOLD'}
            </motion.p>
            {phase === 'sold' && leader && (
              <p className="text-sm text-slate-300">
                To <span className="font-bold" style={{ color: leader.franchise.color === '#0c3b2e' ? '#2dd4bf' : leader.franchise.color }}>
                  {leader.franchise.name}
                </span>{' '}
                for <span className="font-mono font-bold text-gold-300">{currentBidLakh !== null ? formatPurse(currentBidLakh) : ''}</span>
              </p>
            )}
            {phase === 'unsold' && <p className="text-sm text-slate-400">No bids received — player returns to pool</p>}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-400">Live bidding</p>
        <button
          onClick={onPauseToggle}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-300 transition hover:bg-white/5"
        >
          {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          {paused ? 'Resume' : 'Pause'}
        </button>
      </div>

      <div className="mt-4 grid grid-cols-[1fr_auto] items-end gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">Current bid</p>
          <p className="font-mono text-4xl font-bold tracking-tight text-gold-300 md:text-5xl">
            {currentBidLakh !== null ? formatPurse(currentBidLakh) : formatPurse(player.basePriceLakh)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {currentBidLakh === null ? 'Base price — awaiting first bid' : `Base ${formatPurse(player.basePriceLakh)}`}
          </p>
        </div>
        {/* Countdown */}
        <div
          className={`flex h-20 w-20 flex-col items-center justify-center rounded-2xl border md:h-24 md:w-24 ${
            urgent ? 'border-red-500/50 bg-red-500/10' : 'border-gold-500/30 bg-gold-500/5'
          }`}
          role="timer"
          aria-label={`${secondsLeft} seconds remaining`}
        >
          <p className={`font-mono text-3xl font-bold tabular-nums md:text-4xl ${urgent ? 'animate-pulse-soft text-red-400' : 'text-white'}`}>
            {secondsLeft}
          </p>
          <p className="flex items-center gap-1 text-[9px] font-semibold uppercase tracking-widest text-slate-500">
            <Hourglass className="h-2.5 w-2.5" /> secs
          </p>
        </div>
      </div>

      {/* Leader */}
      <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
        {leader ? (
          <p className="flex items-center gap-2 text-sm text-slate-300">
            <Gavel className="h-4 w-4 text-gold-400" />
            Highest bid by{' '}
            <span className="font-display font-bold" style={{ color: leader.franchise.color === '#0c3b2e' ? '#2dd4bf' : leader.franchise.color }}>
              {leader.franchise.shortName} · {leader.franchise.name}
            </span>
          </p>
        ) : (
          <p className="text-sm text-slate-500">No bids yet — the floor is open</p>
        )}
      </div>

      {/* Increment selector */}
      <div className="mt-4">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">Bid increment</p>
        <div className="grid grid-cols-4 gap-2" role="group" aria-label="Bid increment">
          {BID_INCREMENTS.map((inc) => (
            <button
              key={inc}
              onClick={() => onSetIncrement(inc)}
              aria-pressed={incrementLakh === inc}
              className={`rounded-lg border py-2 font-mono text-sm font-bold transition ${
                incrementLakh === inc
                  ? 'border-gold-500/60 bg-gold-500/15 text-gold-300'
                  : 'border-white/10 text-slate-400 hover:border-white/25 hover:text-white'
              }`}
            >
              +{inc}
            </button>
          ))}
        </div>
      </div>

      {/* BID button — demo acts as the selected franchise's manager */}
      <div className="mt-4">
        {demo ? (
          <GoldButton
            full
            disabled={paused || phase !== 'on-block' || nextBid > demo.purseLakh}
            onClick={() => onBid(demo.franchise.id)}
          >
            <Gavel className="h-4 w-4" />
            Bid {formatPurse(nextBid)} · {demo.franchise.shortName}
          </GoldButton>
        ) : (
          <p className="rounded-lg border border-dashed border-white/15 py-3 text-center text-xs text-slate-500">
            Pick a franchise below to bid as its manager (demo)
          </p>
        )}
        {paused && phase === 'on-block' && (
          <p className="mt-2 text-center text-xs text-warning">Bidding is paused</p>
        )}
      </div>
    </div>
  );
}
