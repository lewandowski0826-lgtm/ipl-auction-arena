import { useState } from 'react';
import { Gavel } from 'lucide-react';
import { motion } from 'framer-motion';
import { AuctionRoomFooterNote, AuctionRoomHeader } from '@/components/auction/AuctionRoomHeader';
import { AuctioneerConsole } from '@/components/auction/AuctioneerConsole';
import { ActivityPanel } from '@/components/auction/ActivityPanel';
import { BiddingPanel } from '@/components/auction/BiddingPanel';
import { FranchiseSidebar } from '@/components/auction/FranchiseSidebar';
import { PlayerSpotlight } from '@/components/auction/PlayerSpotlight';
import { useAuctionRoom } from '@/lib/useAuctionRoom';
import { MOCK_PARTICIPANTS } from '@/data/mock';
import type { AuctionMode } from '@/types/auction';

/**
 * LIVE AUCTION ROOM — frontend demo.
 * All bids, sales and budgets are local mock state; nothing syncs between
 * devices and no backend is contacted. Supports any manager-to-franchise
 * split (up to 12 managers across the franchise list).
 */
export function AuctionRoomPage({ roomCode, mode = 'classic' }: { roomCode: string; mode?: AuctionMode }) {
  const room = useAuctionRoom(mode);
  const [demoFranchiseId, setDemoFranchiseId] = useState<string | null>(CLASSIC_DEMO_TEAM);
  const { active } = room;

  const leaderExists = active?.leadingFranchiseId !== null && active?.leadingFranchiseId !== undefined;
  const statusLabel = active === null
    ? 'Waiting for first player'
    : active.phase === 'on-block'
      ? (room.paused ? 'Paused' : 'Bidding live')
      : active.phase === 'sold'
        ? 'Sold'
        : active.phase === 'unsold'
          ? 'Unsold'
          : 'Complete';

  return (
    <div className="min-h-screen">
      <AuctionRoomHeader
        roomCode={roomCode}
        managerCount={MOCK_PARTICIPANTS.length}
        statusLabel={statusLabel}
        live={active?.phase === 'on-block' && !room.paused}
        onExit={() => window.location.hash = `/${roomCode}`}
      />

      <motion.main
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto w-full max-w-[1500px] px-4 pb-10 pt-5 sm:px-6"
      >
        {/* MOBILE: spotlight + bidding first, single-hand friendly */}
        <div className="grid gap-5 lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_380px]">
          <div className="flex flex-col gap-5">
            {active ? (
              <>
                <PlayerSpotlight player={active.player} currentBidLakh={active.currentBidLakh} />
                <BiddingPanel
                  entry={active}
                  franchises={room.franchiseStates}
                  incrementLakh={room.incrementLakh}
                  paused={room.paused}
                  onSetIncrement={room.setIncrementLakh}
                  onBid={room.placeBid}
                  onPauseToggle={() => room.setPaused(!room.paused)}
                  demoFranchiseId={demoFranchiseId}
                />
              </>
            ) : (
              <EmptyStage onNext={room.nextPlayer} />
            )}

            {/* Mobile: franchise grid below bidding */}
            <div className="lg:hidden">
              <FranchiseSidebar
                franchiseStates={room.franchiseStates}
                leadingFranchiseId={active?.leadingFranchiseId ?? null}
                demoFranchiseId={demoFranchiseId}
                onSelectDemoFranchise={setDemoFranchiseId}
                maxSquad={room.totals.maxSquad}
                maxOverseas={room.totals.maxOverseas}
                overseasCount={room.overseasCount}
              />
            </div>

            <AuctioneerConsole
              active={active}
              upcoming={room.upcoming}
              paused={room.paused}
              isComplete={room.isComplete}
              leaderExists={leaderExists}
              onNextPlayer={room.nextPlayer}
              onMarkSold={room.markSold}
              onMarkUnsold={room.markUnsold}
              onPauseToggle={() => room.setPaused(!room.paused)}
              onPutOnBlock={(playerId) => {
                const player = room.upcoming.find((u) => u.player.id === playerId)?.player;
                if (player) room.putOnBlock(player);
              }}
            />
          </div>

          {/* Desktop sidebar: franchises + activity */}
          <div className="hidden flex-col gap-5 lg:flex lg:max-h-[calc(100vh-6rem)] lg:sticky lg:top-20">
            <FranchiseSidebar
              franchiseStates={room.franchiseStates}
              leadingFranchiseId={active?.leadingFranchiseId ?? null}
              demoFranchiseId={demoFranchiseId}
              onSelectDemoFranchise={setDemoFranchiseId}
              maxSquad={room.totals.maxSquad}
              maxOverseas={room.totals.maxOverseas}
              overseasCount={room.overseasCount}
            />
            <div className="min-h-[280px] flex-1">
              <ActivityPanel history={room.history} />
            </div>
          </div>

          {/* Mobile activity panel */}
          <div className="min-h-[300px] lg:hidden">
            <ActivityPanel history={room.history} />
          </div>
        </div>

        <div className="mt-8">
          <AuctionRoomFooterNote />
        </div>
      </motion.main>
    </div>
  );
}

const CLASSIC_DEMO_TEAM = 'csk';

function EmptyStage({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center gap-5 rounded-2xl glass-panel p-8 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-500/10 text-gold-400">
        <Gavel className="h-8 w-8" />
      </span>
      <div>
        <h2 className="font-display text-2xl font-extrabold text-white">The floor is open</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm text-slate-400">
          Put the first player on the block to start the bidding. Use the auctioneer console below.
        </p>
      </div>
      <button
        onClick={onNext}
        className="rounded-xl bg-gradient-to-b from-gold-300 to-gold-500 px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-night-950 shadow-gold-glow transition hover:-translate-y-0.5"
      >
        Call First Player
      </button>
    </div>
  );
}
