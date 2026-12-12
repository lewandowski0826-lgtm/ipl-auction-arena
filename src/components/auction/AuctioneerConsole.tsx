import { Ban, ChevronRight, Hammer, Pause, Play, Radio } from 'lucide-react';
import { GoldButton } from '@/components/GoldButton';
import type { AuctionPlayerState } from '@/types/auctionRoom';

interface AuctioneerConsoleProps {
  active: AuctionPlayerState | null;
  upcoming: AuctionPlayerState[];
  paused: boolean;
  isComplete: boolean;
  leaderExists: boolean;
  onNextPlayer: () => void;
  onMarkSold: () => void;
  onMarkUnsold: () => void;
  onPauseToggle: () => void;
  onPutOnBlock: (playerId: string) => void;
}

/**
 * Auctioneer-only controls. In the live multiplayer version these actions
 * will be restricted to the host's session — today they drive local mock state.
 */
export function AuctioneerConsole({
  active, upcoming, paused, isComplete, leaderExists, onNextPlayer, onMarkSold, onMarkUnsold, onPauseToggle, onPutOnBlock,
}: AuctioneerConsoleProps) {
  const onBlock = active?.phase === 'on-block';

  return (
    <div className="rounded-2xl border border-gold-500/25 bg-gold-500/[0.06] p-4 md:p-5">
      <h3 className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.2em] text-gold-300">
        <Radio className="h-3.5 w-3.5" /> Auctioneer console
        <span className="ml-auto rounded border border-gold-500/40 px-1.5 py-0.5 font-mono text-[9px] tracking-widest text-gold-400/80">
          HOST ONLY
        </span>
      </h3>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <GoldButton onClick={onNextPlayer} disabled={isComplete || (onBlock && !paused)} full className="!px-3 text-xs">
          <ChevronRight className="h-4 w-4" />
          {onBlock ? (paused ? 'Resume & Next' : 'Next Player') : 'Next Player'}
        </GoldButton>
        <GoldButton variant="outline" onClick={onMarkSold} disabled={!onBlock || !leaderExists} full className="!px-3 text-xs">
          <Hammer className="h-4 w-4" /> Mark Sold
        </GoldButton>
        <GoldButton variant="outline" onClick={onMarkUnsold} disabled={!onBlock} full className="!px-3 text-xs">
          <Ban className="h-4 w-4" /> Mark Unsold
        </GoldButton>
        <GoldButton variant="ghost" onClick={onPauseToggle} disabled={!onBlock} full className="!px-3 text-xs">
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          {paused ? 'Resume' : 'Pause'}
        </GoldButton>
      </div>

      {isComplete ? (
        <p className="mt-3 rounded-lg bg-white/[0.03] px-3 py-2.5 text-center text-xs text-slate-400">
          Every player has been through the auction. The gavel rests.
        </p>
      ) : (
        <div className="mt-3">
          <p className="mb-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.25em] text-slate-500">
            Set next player on block
          </p>
          <div className="flex flex-wrap gap-2">
            {upcoming.length === 0 && <span className="text-xs text-slate-600">Pool empty</span>}
            {upcoming.map((u) => (
              <button
                key={u.player.id}
                onClick={() => onPutOnBlock(u.player.id)}
                disabled={onBlock && !paused}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-gold-500/50 hover:text-gold-300 disabled:opacity-40"
              >
                {u.player.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

