import { Check, Copy, Crown, Share2, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GlassPanel, PageShell } from '@/components/GlassPanel';
import { GoldButton } from '@/components/GoldButton';
import { TopNav } from '@/components/TopNav';
import { CLASSIC_IPL_FRANCHISES, MOCK_PARTICIPANTS } from '@/data/mock';
import type { Franchise, Participant } from '@/types/auction';
import { useRouter } from '@/lib/router';

const MAX_PARTICIPANTS = 12;

/**
 * Waiting-room preview. MOCK: participants are sample data, the room code is
 * taken from the URL but no lobby exists yet — the "Start Auction" button is
 * intentionally host-only and disabled until the backend lands.
 */
export function WaitingRoomPage({ roomCode }: { roomCode: string }) {
  const participants: Participant[] = MOCK_PARTICIPANTS;
  const [copied, setCopied] = useState(false);
  const { navigate } = useRouter();

  useEffect(() => {
    document.title = `Room ${roomCode} · IPL Auction Arena`;
  }, [roomCode]);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(roomCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const assigned = new Set(participants.map((p) => p.franchiseId));
  const openFranchises = CLASSIC_IPL_FRANCHISES.filter((f) => !assigned.has(f.id));
  const seats = buildSeatList(participants, openFranchises);

  return (
    <div className="min-h-screen">
      <TopNav />
      <PageShell className="max-w-5xl">
        {/* ROOM HEADER */}
        <div className="mb-8 flex flex-col items-center gap-5 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="mb-1 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
              Waiting Room
            </p>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">
              Everyone in position?
            </h1>
            <p className="mt-2 flex flex-wrap items-center justify-center gap-2 text-sm text-slate-400 md:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-gold-400" />
                {participants.length}/{MAX_PARTICIPANTS} managers seated
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:inline-block" />
              <span>Start when the host is ready</span>
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 rounded-2xl border border-gold-500/30 bg-gold-500/10 px-6 py-4 md:items-end">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-400/80">
              Room code
            </span>
            <span className="font-mono text-3xl font-bold tracking-[0.25em] text-gold-300">{roomCode}</span>
            <button
              onClick={copyCode}
              className="mt-1 inline-flex items-center gap-1.5 rounded-lg border border-gold-500/40 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-gold-300 transition hover:bg-gold-500/15"
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {copied ? 'Copied' : 'Copy code'}
            </button>
          </div>
        </div>

        {/* SEATED MANAGERS */}
        <section aria-labelledby="seated-h" className="mb-10">
          <h2 id="seated-h" className="mb-4 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.15em] text-white">
            <Crown className="h-4 w-4 text-gold-400" /> Seated managers
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {participants.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
              >
                <ParticipantCard participant={p} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* FRANCHISE BOARD */}
        <section aria-labelledby="board-h" className="mb-12">
          <h2 id="board-h" className="mb-4 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.15em] text-white">
            <Share2 className="h-4 w-4 text-gold-400" /> Franchise board
          </h2>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {seats.map((entry, i) =>
              entry.type === 'taken' ? (
                <BoardTile key={`t-${i}`} franchise={entry.franchise} managers={entry.managers} />
              ) : (
                <BoardTile key={`o-${i}`} franchise={entry.franchise} open />
              )
            )}
          </div>
        </section>

        {/* HOST CONTROLS */}
        <GlassPanel className="flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h3 className="font-display text-base font-bold text-white">Host controls</h3>
            <p className="mt-1 max-w-md text-sm text-slate-400">
              The gavel drops when every seat is filled or the host kicks things off.
              This demo runs the auction on one device — actions don't sync between phones yet.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <GoldButton variant="outline" onClick={() => navigate('/join')}>
              Join as Manager
            </GoldButton>
            <GoldButton onClick={() => navigate(`/room/${roomCode}/live`)} title="Demo — opens this device's live auction room">
              Start Auction
            </GoldButton>
          </div>
        </GlassPanel>

        <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-widest text-slate-600">
          Preview build · participants shown are mock data
        </p>
      </PageShell>
    </div>
  );
}

function buildSeatList(
  participants: Participant[],
  openFranchises: Franchise[]
): Array<{ type: 'taken'; franchise: Franchise; managers: Participant[] } | { type: 'open'; franchise: Franchise }> {
  const byFranchise = new Map<string, Participant[]>();
  for (const p of participants) {
    if (!p.franchiseId) continue;
    const list = byFranchise.get(p.franchiseId) ?? [];
    list.push(p);
    byFranchise.set(p.franchiseId, list);
  }
  const taken = [...byFranchise.entries()].map(([id, managers]) => ({
    type: 'taken' as const,
    franchise: CLASSIC_IPL_FRANCHISES.find((f) => f.id === id)!,
    managers,
  }));
  const open = openFranchises.map((franchise) => ({ type: 'open' as const, franchise }));
  return [...taken, ...open].slice(0, 10);
}

function ParticipantCard({ participant: p }: { participant: Participant }) {
  const franchise = CLASSIC_IPL_FRANCHISES.find((f) => f.id === p.franchiseId);
  return (
    <div className="glass-panel flex items-center gap-3.5 rounded-xl p-4">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-sm font-extrabold text-night-950"
        style={{ backgroundColor: franchise?.color ?? '#334868' }}
        aria-hidden
      >
        {p.name.slice(0, 2).toUpperCase()}
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 truncate font-display text-sm font-bold text-white">
          {p.name}
          {p.isHost && <Crown className="h-3.5 w-3.5 shrink-0 text-gold-400" aria-label="Host" />}
          {p.role === 'co-manager' && (
            <span className="rounded border border-teal-400/40 bg-teal-400/10 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-teal-300">
              Co
            </span>
          )}
        </p>
        <p className="truncate text-xs text-slate-500">
          {franchise ? `${franchise.name}` : 'Unassigned'}
        </p>
      </div>
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full ${
          p.isReady ? 'bg-emerald-400/15 text-emerald-400' : 'bg-white/5 text-slate-600'
        }`}
        aria-label={p.isReady ? 'Ready' : 'Not ready'}
      >
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
    </div>
  );
}

function BoardTile({ franchise: f, managers, open = false }: { franchise: Franchise; managers?: Participant[]; open?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border p-3.5 ${
        open ? 'border-dashed border-white/10 bg-white/[0.02]' : 'border-white/12 bg-white/[0.04]'
      }`}
    >
      <span className="absolute inset-x-0 top-0 h-0.5" style={{ backgroundColor: f.color }} aria-hidden />
      <p className="truncate font-display text-xs font-bold text-white">{f.name}</p>
      {open ? (
        <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-slate-600">Open seat</p>
      ) : (
        <div className="mt-2 flex flex-wrap gap-1">
          {managers?.map((m) => (
            <span key={m.id} className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">
              {m.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
