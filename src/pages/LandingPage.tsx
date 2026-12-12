import { Trophy, Users, Zap, Gavel, ClipboardList, Crown } from 'lucide-react';
import { motion } from 'framer-motion';
import { GoldButton } from '@/components/GoldButton';
import { GlassPanel } from '@/components/GlassPanel';
import { TopNav } from '@/components/TopNav';
import { Link } from '@/lib/router';

const stats = [
  { value: '12', label: 'Franchise Owners' },
  { value: '10', label: 'IPL Teams' },
  { value: '₹120 Cr', label: 'Total Purse' },
  { value: '1', label: 'Gavel Drop' },
];

const steps = [
  {
    icon: ClipboardList,
    title: 'Set up the room',
    body: 'Pick Classic IPL mode or build a custom league, set purse sizes and share the room code with friends.',
  },
  {
    icon: Users,
    title: 'Claim your franchise',
    body: 'Up to 12 managers join from any device. Multiple managers can even co-pilot the same franchise.',
  },
  {
    icon: Gavel,
    title: 'Bid, duel, win',
    body: 'Nominate marquee players, trade rapid-fire bids in real time and build the squad of the season.',
  },
];

const features = [
  { icon: Zap, title: 'Real-time bidding', body: 'Lightning-fast bid duels with live timers and instant gavel drops.' },
  { icon: Crown, title: 'Co-manager mode', body: 'Team up — multiple managers can share control of one franchise.' },
  { icon: Trophy, title: 'Full auction stats', body: 'Squad composition, purse burn-down and spend-per-player analytics.' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export function LandingPage() {
  return (
    <div className="min-h-screen">
      <TopNav />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="field-noise pointer-events-none absolute inset-0" aria-hidden />
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-gold-500/15 blur-[130px]"
          aria-hidden
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-20 pt-16 text-center sm:px-6 md:pb-28 md:pt-24">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5"
          >
            <span className="h-2 w-2 animate-pulse-soft rounded-full bg-gold-400" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-300">
              Season 2026 · Live Auction Nights
            </span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-7xl"
          >
            The Gavel Falls.
            <br />
            <span className="text-gradient-gold">Legends Are Bought.</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg"
          >
            IPL Auction Arena is a multiplayer cricket auction simulator. Host a private room,
            invite up to 12 friends and battle over every crore as you build your dream franchise.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
          >
            <Link to="/create">
              <GoldButton full className="sm:w-auto">
                <Trophy className="h-4 w-4" />
                Create Auction
              </GoldButton>
            </Link>
            <Link to="/join">
              <GoldButton variant="outline" full className="sm:w-auto">
                Join with Room Code
              </GoldButton>
            </Link>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.55, delay: 0.34 }}
            className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-3 md:grid-cols-4"
          >
            {stats.map((s) => (
              <GlassPanel key={s.label} className="px-4 py-5">
                <p className="font-display text-2xl font-extrabold text-gold-300 md:text-3xl">{s.value}</p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-slate-500">{s.label}</p>
              </GlassPanel>
            ))}
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="mb-12 text-center">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">How it works</p>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Three moves to auction night
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassPanel className="group h-full p-7 transition-colors duration-300 hover:border-gold-500/30">
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-500/25 bg-gold-500/10 text-gold-300 transition-transform duration-300 group-hover:scale-110">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-4xl font-extrabold text-white/5">0{i + 1}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.body}</p>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 md:pb-28">
        <div className="grid gap-5 sm:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="flex items-start gap-4">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 text-gold-400">
                <f.icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white">{f.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="relative overflow-hidden border-t border-white/5">
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[110px]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            The podium is waiting.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-slate-400 md:text-base">
            Spin up a room in under a minute — all your friends need is a phone.
          </p>
          <div className="mt-8 flex justify-center">
            <Link to="/create">
              <GoldButton>
                <Trophy className="h-4 w-4" />
                Create Your Auction
              </GoldButton>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 py-8 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-slate-600">
          IPL Auction Arena · A fan-made simulation · Not affiliated with the IPL
        </p>
      </footer>
    </div>
  );
}
