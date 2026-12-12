import { DoorOpen, Gavel, Radio, Users } from 'lucide-react';
import { useState } from 'react';
import { GoldButton } from '@/components/GoldButton';
import { Link } from '@/lib/router';

interface AuctionRoomHeaderProps {
  roomCode: string;
  managerCount: number;
  statusLabel: string;
  live: boolean;
  onExit: () => void;
}

export function AuctionRoomHeader({ roomCode, managerCount, statusLabel, live, onExit }: AuctionRoomHeaderProps) {
  const [confirming, setConfirming] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-night-950/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-4">
          {/* Brand mark only — deliberately NOT a link, so an accidental tap
              mid-auction can't throw the user back to the homepage and
              wipe the in-memory auction state. */}
          <span className="flex shrink-0 items-center gap-2.5" aria-label="IPL Auction Arena">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 via-gold-500 to-gold-700 shadow-gold-glow">
              <Gavel className="h-4 w-4 text-night-950" strokeWidth={2.4} />
              <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/30" />
            </span>
            <span className="hidden font-display text-sm font-extrabold tracking-tight text-white sm:inline">
              AUCTION <span className="text-gradient-gold">ARENA</span>
            </span>
          </span>
          <span className="hidden h-6 w-px bg-white/10 sm:block" aria-hidden />
          <div className="hidden items-center gap-2 rounded-lg border border-gold-500/30 bg-gold-500/10 px-3 py-1.5 sm:flex">
            <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.25em] text-gold-400/80">Room</span>
            <span className="font-mono text-sm font-bold tracking-[0.2em] text-gold-300">{roomCode}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider ${
              live ? 'border-red-500/40 bg-red-500/10 text-red-300' : 'border-white/10 bg-white/[0.03] text-slate-400'
            }`}
          >
            {live && <Radio className="h-3 w-3 animate-pulse-soft" />}
            <span className="hidden sm:inline">{statusLabel}</span>
            <span className="sm:hidden">{live ? 'Live' : 'Idle'}</span>
          </span>

          <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold text-slate-300 md:inline-flex">
            <Users className="h-3 w-3 text-gold-400" /> {managerCount} managers
          </span>

          {confirming ? (
            <span className="flex items-center gap-1.5">
              <GoldButton variant="ghost" className="!px-3 !py-1.5 text-[11px]" onClick={() => {
                setConfirming(false);
                onExit();
              }}>
                Leave
              </GoldButton>
              <GoldButton variant="ghost" className="!px-3 !py-1.5 text-[11px]" onClick={() => setConfirming(false)}>
                Stay
              </GoldButton>
            </span>
          ) : (
            <button
              onClick={() => setConfirming(true)}
              aria-label="Exit auction room"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-300 transition hover:border-red-500/40 hover:text-red-300"
            >
              <DoorOpen className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Exit</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export function AuctionRoomFooterNote() {
  return (
    <p className="text-center font-mono text-[11px] uppercase tracking-widest text-slate-600">
      <Link to="/" className="hover:text-slate-400">IPL Auction Arena</Link>
      {' '}· Demo room · actions stay on this device
    </p>
  );
}
