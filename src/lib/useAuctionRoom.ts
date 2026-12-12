import { useCallback, useMemo, useRef, useState } from 'react';
import { CLASSIC_IPL_FRANCHISES, MOCK_PARTICIPANTS } from '@/data/mock';
import { MOCK_PLAYERS, type Player } from '@/data/players';
import type { AuctionPlayerState, BidRecord, FranchiseState } from '@/types/auctionRoom';

/**
 * useAuctionRoom — the auction engine, isolated from UI.
 *
 * DEMO ONLY: all state is in-memory mock data. Bids, sales and budgets do
 * NOT synchronise between devices and no backend is contacted. The hook
 * exposes intent-style actions (placeBid, markSold, …) so a Supabase
 * subscription layer can later drive the same state shape.
 */

export const BID_INCREMENTS = [10, 20, 50, 100];

export function startingPurseLakh(mode: 'classic' | 'custom'): number {
  return mode === 'custom' ? 12000 : 9000;
}

const MAX_SQUAD = 16;
const MAX_OVERSEAS = 6;

function buildFranchiseStates(purseLakh: number): FranchiseState[] {
  return CLASSIC_IPL_FRANCHISES.map((franchise) => ({
    franchise,
    purseLakh,
    squad: [],
    // MOCK managers: spread the sample participants across teams (many teams co-managed).
    managers: MOCK_PARTICIPANTS.filter((p) => p.franchiseId === franchise.id),
  }));
}

function buildQueue(): AuctionPlayerState[] {
  return MOCK_PLAYERS.map((player) => ({
    player,
    phase: 'available' as const,
    currentBidLakh: null,
    leadingFranchiseId: null,
  }));
}

export function useAuctionRoom(mode: 'classic' | 'custom' = 'classic') {
  const [franchiseStates, setFranchiseStates] = useState<FranchiseState[]>(() =>
    buildFranchiseStates(startingPurseLakh(mode))
  );
  const [queue, setQueue] = useState<AuctionPlayerState[]>(buildQueue);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [history, setHistory] = useState<BidRecord[]>([]);
  const [incrementLakh, setIncrementLakh] = useState(10);
  const [paused, setPaused] = useState(false);
  const historyId = useRef(0);

  const active = activeIndex === null ? null : queue[activeIndex];
  const upcoming = useMemo(
    () => queue.filter((q) => q.phase === 'available' && q !== active).slice(0, 3),
    [queue, active]
  );
  const isComplete = queue.every((q) => q.phase === 'sold' || q.phase === 'unsold');

  const pushHistory = useCallback((record: Omit<BidRecord, 'id' | 'at'>) => {
    historyId.current += 1;
    setHistory((h) => [{ ...record, id: `h${historyId.current}`, at: Date.now() }, ...h].slice(0, 30));
  }, []);

  const putOnBlock = useCallback(
    (player: Player) => {
      setQueue((q) => {
        const targetIdx = q.findIndex((entry) => entry.player.id === player.id);
        if (targetIdx < 0) return q;
        return q.map((entry, i) =>
          i === targetIdx
            ? { ...entry, phase: 'on-block' as const, currentBidLakh: null, leadingFranchiseId: null }
            : entry
        );
      });
      setActiveIndex((idx) => {
        const target = queue.findIndex((q) => q.player.id === player.id);
        return target >= 0 ? target : idx;
      });
      pushHistory({
        kind: 'bid',
        franchiseId: null,
        franchiseShort: null,
        franchiseColor: null,
        playerName: player.name,
        amountLakh: player.basePriceLakh,
      });
    },
    [queue, pushHistory]
  );

  const nextPlayer = useCallback(() => {
    const nextIdx = queue.findIndex((q) => q.phase === 'available');
    if (nextIdx < 0) return;
    const entry = queue[nextIdx];
    setQueue((q) =>
      q.map((e, i) => (i === nextIdx ? { ...e, phase: 'on-block' as const, currentBidLakh: null, leadingFranchiseId: null } : e))
    );
    setActiveIndex(nextIdx);
    setPaused(false);
    pushHistory({
      kind: 'bid',
      franchiseId: null,
      franchiseShort: null,
      franchiseColor: null,
      playerName: entry.player.name,
      amountLakh: entry.player.basePriceLakh,
    });
  }, [queue, pushHistory]);

  const canBid = useCallback(
    (state: FranchiseState, entry: AuctionPlayerState): boolean => {
      if (entry.phase !== 'on-block') return false;
      if (paused) return false;
      if (state.squad.length >= MAX_SQUAD) return false;
      const nextAmount = (entry.currentBidLakh ?? entry.player.basePriceLakh - incrementLakh) + incrementLakh;
      return nextAmount <= state.purseLakh;
    },
    [incrementLakh, paused]
  );

  const placeBid = useCallback(
    (franchiseId: string) => {
      if (activeIndex === null || !active || active.phase !== 'on-block' || paused) return;
      const state = franchiseStates.find((f) => f.franchise.id === franchiseId);
      if (!state) return;
      const nextAmount = (active.currentBidLakh ?? active.player.basePriceLakh - incrementLakh) + incrementLakh;
      if (!canBid(state, active)) return;

      setQueue((q) =>
        q.map((e, i) =>
          i === activeIndex ? { ...e, currentBidLakh: nextAmount, leadingFranchiseId: franchiseId } : e
        )
      );
      pushHistory({
        kind: 'bid',
        franchiseId,
        franchiseShort: state.franchise.shortName,
        franchiseColor: state.franchise.color,
        playerName: active.player.name,
        amountLakh: nextAmount,
      });
    },
    [active, activeIndex, franchiseStates, incrementLakh, paused, canBid, pushHistory]
  );

  const resolveSale = useCallback(
    (sold: boolean) => {
      if (activeIndex === null || !active || active.phase !== 'on-block') return;
      const winner = sold ? active.leadingFranchiseId : null;
      const amount = active.currentBidLakh;

      setQueue((q) =>
        q.map((e, i) => (i === activeIndex ? { ...e, phase: sold ? ('sold' as const) : ('unsold' as const) } : e))
      );

      if (sold && winner && amount !== null) {
        setFranchiseStates((fs) =>
          fs.map((f) =>
            f.franchise.id === winner
              ? {
                  ...f,
                  purseLakh: f.purseLakh - amount,
                  squad: [
                    ...f.squad,
                    {
                      playerId: active.player.id,
                      name: active.player.name,
                      role: active.player.role,
                      overseas: active.player.overseas,
                      priceLakh: amount,
                    },
                  ],
                }
              : f
          )
        );
      }

      const winningState = franchiseStates.find((f) => f.franchise.id === winner);
      pushHistory({
        kind: sold ? 'sold' : 'unsold',
        franchiseId: winner,
        franchiseShort: winningState?.franchise.shortName ?? null,
        franchiseColor: winningState?.franchise.color ?? null,
        playerName: active.player.name,
        amountLakh: sold ? amount : null,
      });
    },
    [active, activeIndex, franchiseStates, pushHistory]
  );

  const markSold = useCallback(() => {
    if (!active?.leadingFranchiseId) return; // no bids yet — cannot sell
    resolveSale(true);
  }, [active, resolveSale]);

  const markUnsold = useCallback(() => resolveSale(false), [resolveSale]);

  const overseasCount = useCallback(
    (state: FranchiseState) => state.squad.filter((s) => s.overseas).length,
    []
  );

  return {
    // data
    franchiseStates,
    active,
    activeIndex,
    upcoming,
    history,
    incrementLakh,
    paused,
    isComplete,
    totals: { maxSquad: MAX_SQUAD, maxOverseas: MAX_OVERSEAS },
    // actions
    setIncrementLakh,
    placeBid,
    nextPlayer,
    markSold,
    markUnsold,
    setPaused,
    putOnBlock,
    overseasCount,
    canBid,
  };
}

export type AuctionRoom = ReturnType<typeof useAuctionRoom>;
