import { Gavel } from 'lucide-react';
import { Link } from '@/lib/router';

export function AuctionLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dims = size === 'lg' ? 'h-14 w-14' : size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  const icon = size === 'lg' ? 'h-7 w-7' : size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  const title = size === 'lg' ? 'text-3xl md:text-4xl' : size === 'sm' ? 'text-sm' : 'text-lg';
  const sub = size === 'lg' ? 'text-[11px] md:text-xs tracking-[0.45em]' : 'text-[8px] tracking-[0.35em]';

  return (
    <Link to="/" className="group flex items-center gap-3" ariaLabel="IPL Auction Arena home">
      <span
        className={`relative flex ${dims} items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 via-gold-500 to-gold-700 shadow-gold-glow transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105`}
      >
        <Gavel className={`${icon} text-night-950`} strokeWidth={2.4} />
        <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/30" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display ${title} font-extrabold tracking-tight text-white`}>
          AUCTION <span className="text-gradient-gold">ARENA</span>
        </span>
        <span className={`mt-1 font-display font-semibold uppercase text-gold-400/80 ${sub}`}>
          Premier League
        </span>
      </span>
    </Link>
  );
}
