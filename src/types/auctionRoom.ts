import type { Franchise, Participant } from '@/types/auction';

/**
 * Auction-room domain types. MOCK/demo: state lives in memory only.
 * Shapes are deliberately flat so they map onto future Supabase tables
 * (franchises, participants, players, bids) without UI changes.
 * Multiple managers may belong to one franchise — never assume 1:1.
 */

export interface FranchiseState {
  franchise: Franchise;
  purseLakh: number;
  squad: SquadMember[];
  managers: Participant[];
}

export interface SquadMember {
  playerId: string;
  name: string;
  role: string;
  overseas: boolean;
  priceLakh: number;
}

export type AuctionPhase = 'available' | 'on-block' | 'sold' | 'unsold' | 'complete';

export interface BidRecord {
  id: string;
  kind: 'bid' | 'sold' | 'unsold';
  franchiseId: string | null;
  franchiseShort: string | null;
  franchiseColor: string | null;
  playerName: string;
  amountLakh: number | null;
  at: number;
}

export interface AuctionPlayerState {
  player: import('@/data/players').Player;
  phase: AuctionPhase;
  /** null until the first bid lands */
  currentBidLakh: number | null;
  leadingFranchiseId: string | null;
}
