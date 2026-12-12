/**
 * Domain types for IPL Auction Arena.
 *
 * NOTE: This is frontend-only for now. These shapes are designed to map
 * cleanly onto a future Supabase schema (auctions / franchises / participants
 * tables) but nothing here talks to a database yet — see src/data/mock.ts.
 */

export type AuctionMode = 'classic' | 'custom';

export interface Franchise {
  id: string;
  name: string;
  shortName: string;
  city: string;
  /** Tailwind-ish hex used for the team accent color. */
  color: string;
}

export type ParticipantRole = 'owner' | 'co-manager';

export interface Participant {
  id: string;
  name: string;
  franchiseId: string | null;
  role: ParticipantRole;
  isHost: boolean;
  isReady: boolean;
}

export interface AuctionConfig {
  mode: AuctionMode;
  roomCode: string;
  franchises: Franchise[];
  /** Base purse per franchise, in lakhs (₹ Cr displayed derived). */
  purseLakh: number;
  maxParticipants: number;
  managersPerFranchise: number;
}

export interface AuctionLobby {
  config: AuctionConfig;
  participants: Participant[];
}
