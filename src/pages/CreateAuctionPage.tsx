import { BadgeCheck, Crown, Layers, Plus, Shield, Sparkles, Users, Wrench, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GlassPanel, PageHeading, PageShell } from '@/components/GlassPanel';
import { GoldButton } from '@/components/GoldButton';
import { TopNav } from '@/components/TopNav';
import { CLASSIC_IPL_FRANCHISES, formatPurse, generateRoomCode } from '@/data/mock';
import type { AuctionMode, Franchise } from '@/types/auction';
import { useRouter } from '@/lib/router';

const MAX_PARTICIPANTS = 12;
const MAX_CUSTOM_FRANCHISES = 12;
const PURSE_OPTIONS = [
  { lakh: 9000, label: 'Classic · ₹90 Cr' },
  { lakh: 12000, label: 'Big Board · ₹120 Cr' },
  { lakh: 6000, label: 'Sprint · ₹60 Cr' },
];

interface Slot {
  id: number;
  name: string;
}

export function CreateAuctionPage() {
  const { navigate } = useRouter();
  const [mode, setMode] = useState<AuctionMode | null>(null);
  const [customFranchises, setCustomFranchises] = useState<Franchise[]>([
    { id: 'f1', name: 'Thunder Bolts', shortName: 'THB', city: 'Custom', color: '#e6bd4e' },
    { id: 'f2', name: 'Coastal Kings', shortName: 'COK', city: 'Custom', color: '#2dd4bf' },
  ]);
  const [slots, setSlots] = useState<Slot[]>([{ id: 1, name: 'You (Host)' }]);
  const [purseLakh, setPurseLakh] = useState(9000);
  const roomCode = useMemo(() => generateRoomCode(), []);

  const activeFranchises = mode === 'classic' ? CLASSIC_IPL_FRANCHISES : mode === 'custom' ? customFranchises : [];
  const managersPerFranchise = slots.length > activeFranchises.length && activeFranchises.length > 0
    ? Math.ceil(slots.length / activeFranchises.length)
    : 1;

  const addSlot = () => {
    if (slots.length >= MAX_PARTICIPANTS) return;
    setSlots((s) => [...s, { id: Date.now(), name: '' }]);
  };
  const removeSlot = (id: number) => setSlots((s) => s.filter((x) => x.id !== id));
  const renameSlot = (id: number, name: string) =>
    setSlots((s) => s.map((x) => (x.id === id ? { ...x, name } : x)));

  const addCustomFranchise = () => {
    if (customFranchises.length >= MAX_CUSTOM_FRANCHISES) return;
    const n = customFranchises.length + 1;
    setCustomFranchises((f) => [
      ...f,
      {
        id: `f${Date.now()}`,
        name: `Franchise ${n}`,
        shortName: `F${n}`.slice(0, 3).toUpperCase(),
        city: 'Custom',
        color: ['#e6bd4e', '#2dd4bf', '#e0455e', '#60a5fa', '#f472b6', '#a3e635'][n % 6],
      },
    ]);
  };

  const canProceed = mode !== null && slots.every((s) => s.name.trim().length > 0) &&
    (mode === 'classic' || customFranchises.length >= 2);

  const openWaitingRoom = () => {
    if (!canProceed) return;
    // MOCK: navigation only — config is not persisted anywhere yet.
    navigate(`/room/${roomCode}`);
  };

  return (
    <div className="min-h-screen">
      <TopNav />
      <PageShell>
        <PageHeading
          eyebrow="Setup"
          title="Create Your Auction"
          subtitle="Choose a format, fill the manager seats and share the room code. Everything below is a frontend preview with mock data for now."
        />

        {/* MODE SELECT */}
        <div className="grid gap-4 md:grid-cols-2">
          <ModeCard
            active={mode === 'classic'}
            onClick={() => setMode('classic')}
            icon={Shield}
            title="Classic IPL"
            body="All 10 IPL franchises with authentic cities. Perfect for a full-length league auction."
            tag="10 franchises"
          />
          <ModeCard
            active={mode === 'custom'}
            onClick={() => setMode('custom')}
            icon={Wrench}
            title="Custom Auction"
            body="Name your own 2–12 franchises and colors. Great for friend leagues and quick drafts."
            tag="2–12 franchises"
          />
        </div>

        <AnimatePresence>
          {mode && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-10 space-y-10"
            >
              {/* FRANCHISES */}
              <section aria-labelledby="franchises-h">
                <SectionHeader icon={Layers} title={mode === 'classic' ? 'IPL Franchises' : 'Your Franchises'} id="franchises-h" />
                {mode === 'classic' ? (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                    {CLASSIC_IPL_FRANCHISES.map((f) => (
                      <FranchiseChip key={f.id} franchise={f} />
                    ))}
                  </div>
                ) : (
                  <div>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                      {customFranchises.map((f) => (
                        <FranchiseChip key={f.id} franchise={f} onRemove={() => setCustomFranchises((list) => list.filter((x) => x.id !== f.id))} />
                      ))}
                      {customFranchises.length < MAX_CUSTOM_FRANCHISES && (
                        <button
                          onClick={addCustomFranchise}
                          className="flex min-h-[84px] flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/15 bg-white/[0.02] text-slate-400 transition hover:border-gold-500/50 hover:text-gold-300"
                        >
                          <Plus className="h-5 w-5" />
                          <span className="text-xs font-semibold">Add franchise</span>
                        </button>
                      )}
                    </div>
                    <p className="mt-3 text-xs text-slate-500">
                      Tap a franchise name to rename it (coming with live editing — currently mock).
                    </p>
                  </div>
                )}
              </section>

              {/* PURSE */}
              <section aria-labelledby="purse-h">
                <SectionHeader icon={Sparkles} title="Purse per Franchise" id="purse-h" />
                <div className="flex flex-wrap gap-3">
                  {PURSE_OPTIONS.map((p) => (
                    <button
                      key={p.lakh}
                      onClick={() => setPurseLakh(p.lakh)}
                      aria-pressed={purseLakh === p.lakh}
                      className={`rounded-xl border px-5 py-3 font-mono text-sm font-semibold transition ${
                        purseLakh === p.lakh
                          ? 'border-gold-500/60 bg-gold-500/15 text-gold-300'
                          : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </section>

              {/* MANAGERS */}
              <section aria-labelledby="managers-h">
                <SectionHeader icon={Users} title={`Manager Seats (${slots.length}/${MAX_PARTICIPANTS})`} id="managers-h" />
                <GlassPanel className="p-5">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {slots.map((slot, i) => (
                      <div key={slot.id} className="flex items-center gap-2">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 font-mono text-xs font-bold text-gold-400">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <input
                          value={slot.name}
                          onChange={(e) => renameSlot(slot.id, e.target.value)}
                          placeholder={i === 0 ? 'Your name' : `Manager ${i + 1} name`}
                          aria-label={`Manager ${i + 1} name`}
                          maxLength={18}
                          className="w-full rounded-lg border border-white/10 bg-night-900/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-gold-500/50 focus:outline-none"
                        />
                        {i === 0 ? (
                          <Crown className="h-4 w-4 shrink-0 text-gold-400" aria-label="Host" />
                        ) : (
                          <button
                            onClick={() => removeSlot(slot.id)}
                            aria-label={`Remove manager ${i + 1}`}
                            className="shrink-0 rounded-lg p-1.5 text-slate-500 transition hover:bg-white/5 hover:text-red-400"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <button
                      onClick={addSlot}
                      disabled={slots.length >= MAX_PARTICIPANTS}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/30 bg-gold-500/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-gold-300 transition hover:bg-gold-500/15 disabled:opacity-30"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add seat
                    </button>
                    <p className="text-xs text-slate-500">
                      {slots.length > activeFranchises.length && activeFranchises.length > 0
                        ? `More managers than franchises — ${managersPerFranchise} managers will share some teams.`
                        : 'Multiple managers can share one franchise later if seats outnumber teams.'}
                    </p>
                  </div>
                </GlassPanel>
              </section>

              {/* SUMMARY + LAUNCH */}
              <GlassPanel className="flex flex-col items-center gap-5 p-6 sm:flex-row sm:justify-between">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                  <SummaryItem label="Room code" value={roomCode} mono />
                  <SummaryItem label="Mode" value={mode === 'classic' ? 'Classic IPL' : 'Custom'} />
                  <SummaryItem label="Franchises" value={String(activeFranchises.length || '—')} />
                  <SummaryItem label="Purse" value={formatPurse(purseLakh)} />
                </div>
                <GoldButton onClick={openWaitingRoom} disabled={!canProceed}>
                  Open Waiting Room
                  <BadgeCheck className="h-4 w-4" />
                </GoldButton>
              </GlassPanel>
              {!canProceed && mode !== null && (
                <p className="-mt-6 text-center text-xs text-warning">
                  Give every manager seat a name{mode === 'custom' && customFranchises.length < 2 ? ' and add at least 2 franchises' : ''} to continue.
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </PageShell>
    </div>
  );
}

function ModeCard({ active, onClick, icon: Icon, title, body, tag }: {
  active: boolean;
  onClick: () => void;
  icon: typeof Shield;
  title: string;
  body: string;
  tag: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-2xl border p-6 text-left transition-all duration-200 ${
        active
          ? 'border-gold-500/60 bg-gold-500/10 shadow-gold-glow'
          : 'glass-panel hover:border-white/25'
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
          active ? 'bg-gold-500/25 text-gold-300' : 'bg-white/5 text-slate-400'
        }`}>
          <Icon className="h-5 w-5" />
        </span>
        <span className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest ${
          active ? 'border-gold-500/50 text-gold-300' : 'border-white/10 text-slate-500'
        }`}>
          {tag}
        </span>
      </div>
      <h3 className={`font-display text-lg font-bold ${active ? 'text-white' : 'text-slate-200'}`}>{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{body}</p>
    </button>
  );
}

function FranchiseChip({ franchise: f, onRemove }: { franchise: Franchise; onRemove?: () => void }) {
  return (
    <div className="group relative flex min-h-[84px] flex-col justify-center rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-white/25">
      <span
        className="absolute left-0 top-3 h-8 w-1 rounded-r-full"
        style={{ backgroundColor: f.color }}
        aria-hidden
      />
      <p className="truncate font-display text-sm font-bold text-white">{f.name}</p>
      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-slate-500">{f.shortName} · {f.city}</p>
      {onRemove && (
        <button
          onClick={onRemove}
          aria-label={`Remove ${f.name}`}
          className="absolute right-1.5 top-1.5 rounded-md p-1 text-slate-600 opacity-0 transition hover:bg-white/5 hover:text-red-400 group-hover:opacity-100"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

function SectionHeader({ icon: Icon, title, id }: { icon: typeof Users; title: string; id: string }) {
  return (
    <div id={id} className="mb-4 flex items-center gap-2.5">
      <Icon className="h-4 w-4 text-gold-400" />
      <h2 className="font-display text-sm font-bold uppercase tracking-[0.15em] text-white">{title}</h2>
    </div>
  );
}

function SummaryItem({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">{label}</p>
      <p className={`text-sm font-bold text-gold-300 ${mono ? 'font-mono tracking-widest' : 'font-display'}`}>{value}</p>
    </div>
  );
}
