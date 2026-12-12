import { Gavel, History, Hammer, Ban } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatPurse } from '@/data/mock';
import type { BidRecord } from '@/types/auctionRoom';

export function ActivityPanel({ history }: { history: BidRecord[] }) {
  return (
    <div className="flex h-full min-h-0 flex-col rounded-2xl glass-panel p-4">
      <h3 className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.2em] text-white">
        <History className="h-3.5 w-3.5 text-gold-400" /> Auction activity
      </h3>

      <div className="mt-3 min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-1" aria-live="polite">
        {history.length === 0 && (
          <p className="rounded-lg border border-dashed border-white/10 px-3 py-6 text-center text-xs text-slate-500">
            Gavel hasn't dropped yet
          </p>
        )}
        {history.map((rec, i) => (
          <motion.div
            key={rec.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs ${
              i === 0 ? 'bg-gold-500/10' : 'bg-white/[0.02]'
            }`}
          >
            <span
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md"
              style={{
                backgroundColor: rec.kind === 'unsold' ? 'rgba(255,255,255,0.06)' : `${rec.franchiseColor ?? '#d9a52f'}33`,
              }}
              aria-hidden
            >
              {rec.kind === 'bid' && <Gavel className="h-3 w-3 text-gold-300" />}
              {rec.kind === 'sold' && <Hammer className="h-3 w-3 text-emerald-400" />}
              {rec.kind === 'unsold' && <Ban className="h-3 w-3 text-slate-500" />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-slate-300">
                {rec.kind === 'bid' && rec.franchiseShort === null && 'On the block'}
                {rec.kind === 'bid' && rec.franchiseShort !== null && (
                  <>
                    <span className="font-bold" style={{ color: rec.franchiseColor === '#0c3b2e' ? '#2dd4bf' : rec.franchiseColor ?? '#fff' }}>
                      {rec.franchiseShort}
                    </span>{' '}
                    bid on {rec.playerName}
                  </>
                )}
                {rec.kind === 'sold' && (
                  <>
                    SOLD · {rec.playerName} to{' '}
                    <span className="font-bold" style={{ color: rec.franchiseColor === '#0c3b2e' ? '#2dd4bf' : rec.franchiseColor ?? '#fff' }}>
                      {rec.franchiseShort}
                    </span>
                  </>
                )}
                {rec.kind === 'unsold' && <>UNSOLD · {rec.playerName}</>}
              </p>
              <p className="font-mono text-[10px] text-slate-600">
                {rec.amountLakh !== null ? formatPurse(rec.amountLakh) : '—'} ·{' '}
                {new Date(rec.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
