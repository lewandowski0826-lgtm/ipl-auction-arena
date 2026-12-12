import type { Franchise, Participant } from '@/types/auction';

/**
 * MOCK DATA — frontend preview only.
 * Nothing here is persisted; a future Supabase backend will replace this file.
 */

export const CLASSIC_IPL_FRANCHISES: Franchise[] = [
  { id: 'csk', name: 'Chennai Super Kings', shortName: 'CSK', city: 'Chennai', color: '#f9cd05' },
  { id: 'mi', name: 'Mumbai Indians', shortName: 'MI', city: 'Mumbai', color: '#004ba0' },
  { id: 'rcb', name: 'Royal Challengers', shortName: 'RCB', city: 'Bengaluru', color: '#d5152c' },
  { id: 'kkr', name: 'Kolkata Knight Riders', shortName: 'KKR', city: 'Kolkata', color: '#3a225d' },
  { id: 'dc', name: 'Delhi Capitals', shortName: 'DC', city: 'Delhi', color: '#17449b' },
  { id: 'pbks', name: 'Punjab Kings', shortName: 'PBKS', city: 'Mohali', color: '#dd1f2d' },
  { id: 'rr', name: 'Rajasthan Royals', shortName: 'RR', city: 'Jaipur', color: '#ea1a85' },
  { id: 'srh', name: 'Sunrisers Hyderabad', shortName: 'SRH', city: 'Hyderabad', color: '#f26522' },
  { id: 'gt', name: 'Gujarat Titans', shortName: 'GT', city: 'Ahmedabad', color: '#0c3b2e' },
  { id: 'lsg', name: 'Lucknow Super Giants', shortName: 'LSG', city: 'Lucknow', color: '#0057a6' },
];

/** Demo lobby participants for the waiting-room preview (MOCK). */
export const MOCK_PARTICIPANTS: Participant[] = [
  { id: 'p1', name: 'Ravi', franchiseId: 'csk', role: 'owner', isHost: true, isReady: true },
  { id: 'p2', name: 'Priya', franchiseId: 'csk', role: 'co-manager', isHost: false, isReady: true },
  { id: 'p3', name: 'Arjun', franchiseId: 'mi', role: 'owner', isHost: false, isReady: true },
  { id: 'p4', name: 'Sana', franchiseId: 'rcb', role: 'owner', isHost: false, isReady: true },
  { id: 'p5', name: 'Dev', franchiseId: 'kkr', role: 'owner', isHost: false, isReady: false },
  { id: 'p6', name: 'Meera', franchiseId: 'srh', role: 'owner', isHost: false, isReady: true },
];

export function generateRoomCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return code;
}

export function formatPurse(lakh: number): string {
  const crore = lakh / 100;
  const rounded = Math.round(crore * 10) / 10;
  return `₹${Number.isInteger(rounded) ? rounded : rounded.toFixed(1)} Cr`;
}
