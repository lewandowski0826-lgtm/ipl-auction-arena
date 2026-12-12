import { Wallet, Users, Globe2 } from 'lucide-react';
import { formatPurse } from '@/data/mock';
import type { FranchiseState } from '@/types/auctionRoom';

interface FranchiseSidebarProps {
  franchiseStates: FranchiseState[];
  leadingFranchiseId: string | null;
  demoFranchiseId: string | null;
  onSelectDemoFranchise: (id: string) => void;
  maxSquad: number;
  maxOverseas: number;
  overseasCount: (state: FranchiseState) => number;
}

export function FranchiseSidebar({
  franchiseStates, leadingFranchiseId, demoFranchiseId, onSelectDemoFranchise, maxSquad, maxOverseas, overseasCount,
}: FranchiseSidebarProps) {
  return (
    <aside aria-label="Franchise purse board" className="flex flex-col gap-2.5">
      {franchiseStates.map((state) => {
        const { franchise, purseLakh, squad } = state;
        const overseas = overseasCount(state);
        const isLeading = franchise.id === leadingFranchiseId;
        const isDemo = franchise.id === demoFranchiseId;
        const purseRatio = Math.max(0.08, purseLakh / 9000);

        return (
          <button
            key={franchise.id}
            onClick={() => onSelectDemoFranchise(franchise.id)}
            aria-pressed={isDemo}
            className={`relative overflow-hidden rounded-xl border p-3.5 text-left transition-all duration-200 ${
              isDemo
                ? 'border-gold-500/60 bg-gold-500/10 shadow-gold-glow'
                : 'border-white/10 bg-white/[0.03] hover:border-white/25'
            }`}
          >
            <span className="absolute inset-y-0 left-0 w-1" style={{ backgroundColor: franchise.color }} aria-hidden />
            {isLeading && (
              <span className="absolute right-2 top-2 rounded bg-gold-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-gold-300">
                Leading
              </span>
            )}
            <div className="flex items-center justify-between gap-2 pl-2">
              <p className="truncate font-display text-sm font-bold text-white">{franchise.name}</p>
              <span className="shrink-0 font-mono text-[10px] font-bold text-slate-500">{franchise.shortName}</span>
            </div>

            <div className="mt-2 flex items-center gap-3 pl-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1">
                <Wallet className="h-3 w-3 text-gold-400" />
                <span className="font-mono font-bold text-gold-300">{formatPurse(purseLakh)}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="h-3 w-3" /> {squad.length}/{maxSquad}
              </span>
              <span className="inline-flex items-center gap-1">
                <Globe2 className="h-3 w-3" /> {overseas}/{maxOverseas}
              </span>
            </div>

            {/* Purse burn bar */}
            <div className="mt-2.5 ml-2 h-1.5 overflow-hidden rounded-full bg-white/8 bg-white/10">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(100, purseRatio * 100)}%`,
                  backgroundColor: franchise.color === '#0c3b2e' ? '#2dd4bf' : franchise.color,
                }}
                aria-hidden
              />
            </div>

            {isDemo && (
              <p className="mt-2 pl-2 text-[10px] font-semibold uppercase tracking-widest text-gold-400">
                Bidding as this franchise
              </p>
            )}
          </button>
        );
      })}
    </aside>
  );
}
