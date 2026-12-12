/**
 * MOCK DATA — sample player pool for the auction room demo.
 * Replaced by the real player registry when the Supabase backend lands.
 */

export type PlayerRole = 'Batter' | 'Bowler' | 'All-Rounder' | 'Wicket-Keeper';
export type PlayerStatus = 'available' | 'on-block' | 'sold' | 'unsold';

export interface PlayerStats {
  matches: number;
  runs: number;
  wickets: number;
  strikeRate: number;
  economy: number;
  average: number;
}

export interface Player {
  id: string;
  name: string;
  country: string;
  role: PlayerRole;
  battingStyle: string;
  bowlingStyle: string | null;
  basePriceLakh: number;
  overseas: boolean;
  stats: PlayerStats;
  /** Placeholder portrait seed — no real likeness, just an initials card. */
  portraitHue: number;
}

export const MOCK_PLAYERS: Player[] = [
  {
    id: 'pl1', name: 'Aarav Mehta', country: 'India', role: 'Batter',
    battingStyle: 'Right-hand Bat', bowlingStyle: null,
    basePriceLakh: 200, overseas: false, portraitHue: 42,
    stats: { matches: 142, runs: 4310, wickets: 0, strikeRate: 138.2, economy: 0, average: 36.9 },
  },
  {
    id: 'pl2', name: 'Jalen Cross', country: 'West Indies', role: 'All-Rounder',
    battingStyle: 'Left-hand Bat', bowlingStyle: 'Right-arm Fast',
    basePriceLakh: 150, overseas: true, portraitHue: 168,
    stats: { matches: 98, runs: 1870, wickets: 84, strikeRate: 151.4, economy: 8.9, average: 22.3 },
  },
  {
    id: 'pl3', name: 'Rohan Iyer', country: 'India', role: 'Wicket-Keeper',
    battingStyle: 'Right-hand Bat', bowlingStyle: null,
    basePriceLakh: 100, overseas: false, portraitHue: 208,
    stats: { matches: 121, runs: 2940, wickets: 0, strikeRate: 129.7, economy: 0, average: 30.4 },
  },
  {
    id: 'pl4', name: 'Tavius Bone', country: 'England', role: 'Bowler',
    battingStyle: 'Right-hand Bat', bowlingStyle: 'Left-arm Fast',
    basePriceLakh: 200, overseas: true, portraitHue: 12,
    stats: { matches: 87, runs: 410, wickets: 118, strikeRate: 112.8, economy: 8.1, average: 21.7 },
  },
  {
    id: 'pl5', name: 'Keshav Nair', country: 'India', role: 'All-Rounder',
    battingStyle: 'Right-hand Bat', bowlingStyle: 'Right-arm Off-spin',
    basePriceLakh: 150, overseas: false, portraitHue: 96,
    stats: { matches: 133, runs: 2480, wickets: 76, strikeRate: 134.6, economy: 7.6, average: 25.9 },
  },
  {
    id: 'pl6', name: 'Diego Salas', country: 'South Africa', role: 'Batter',
    battingStyle: 'Right-hand Bat', bowlingStyle: 'Right-arm Leg-spin',
    basePriceLakh: 100, overseas: true, portraitHue: 280,
    stats: { matches: 110, runs: 3160, wickets: 12, strikeRate: 141.9, economy: 7.2, average: 32.1 },
  },
  {
    id: 'pl7', name: 'Imran Qureshi', country: 'Pakistan', role: 'Bowler',
    battingStyle: 'Left-hand Bat', bowlingStyle: 'Left-arm Off-spin',
    basePriceLakh: 100, overseas: true, portraitHue: 320,
    stats: { matches: 76, runs: 340, wickets: 94, strikeRate: 118.0, economy: 7.8, average: 19.4 },
  },
  {
    id: 'pl8', name: 'Vikram Rathore', country: 'India', role: 'Batter',
    battingStyle: 'Left-hand Bat', bowlingStyle: null,
    basePriceLakh: 200, overseas: false, portraitHue: 60,
    stats: { matches: 158, runs: 4820, wickets: 2, strikeRate: 132.5, economy: 0, average: 38.4 },
  },
];
