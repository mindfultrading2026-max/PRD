"use client"

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/section-heading'

const featureTiles = [
  {
    title: 'Journal effortlessly',
    description: 'Drop in your trades and the journal fills itself in seconds. Entries, exits, stops, and tags appear without extra work.',
    bullets: ['Paste trades straight from your broker', 'Tags and notes added automatically', 'Keep everything in one place', 'No spreadsheet cleanup ever']
  },
  {
    title: 'Mindful AI coaching',
    description: 'After each session you get one short lesson for tomorrow—written in plain English, not alarming alerts.',
    bullets: ['Simple feedback you can act on', 'Gentle reminders when risk drifts', 'Spot repeat mistakes early', 'Supportive tone that teaches']
  },
  {
    title: 'See your edge clearly',
    description: 'See win rate, risk/reward, and top setups in one clean view so you always know what’s working.',
    bullets: ['Quick performance snapshot', 'Filter by setup or timeframe', 'Spot hot and cold streaks', 'Always up to date automatically']
  },
  {
    title: 'Protect your risk',
    description: 'Sizing help and gentle nudges keep you steady before emotion takes over—without noisy alarms.',
    bullets: ['See the right size before you enter', 'Heads-up when daily loss limits creep', 'Weekly view of drawdown health', 'Track how often you follow your plan']
  },
  {
    title: 'Reflect, refine, repeat',
    description: 'Weekly notes, quick mood check-ins, and easy exports make reflection fast and rewarding.',
    bullets: ['Three-sentence weekly recap', 'See small wins build up', 'Connect mood with results', 'Share or export in one click']
  },
  {
    title: 'Built-in scaling analytics',
    description: 'A Growth Compass shows when your habits are strong enough to size up—without guessing or rushing.',
    bullets: [
      'Milestones based on consistency and drawdown',
      'One focus lever surfaced each week',
      'Plain-language view of risk and equity impact',
      'Weekly check-in keeps growth steady'
    ]
  }
]

export function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-title" className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" aria-hidden />
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 sm:gap-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Features"
          title="Everything You Need to Trade with Clarity."
          subtitle="From effortless journaling to mindful coaching—every feature helps you learn faster and stress less."
          className="max-w-4xl text-center lg:text-left"
          titleClassName="text-[34px] sm:text-[44px]"
          subtitleClassName="text-lg sm:text-xl"
        />
        <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featureTiles.map((tile, index) => (
            <motion.article
              key={tile.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.05 }}
              className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-white/70 bg-white/95 p-6 shadow-[0_30px_70px_-42px_rgba(15,23,42,0.32)] backdrop-blur transition duration-300 hover:shadow-[0_40px_90px_-46px_rgba(14,165,233,0.45)]"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(120% 120% at 0% 0%, rgba(20,184,166,0.18), transparent 55%), radial-gradient(120% 120% at 100% 100%, rgba(56,189,248,0.2), transparent 55%)'
                }}
              />
              <h3 className="text-[20px] font-semibold text-slate-900">{tile.title}</h3>
              <p className="text-[15px] leading-relaxed text-slate-600">{tile.description}</p>
              <ul className="mt-auto space-y-2 text-sm text-slate-600">
                {tile.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span
                      className="mt-[6px] h-1.5 w-1.5 rounded-full bg-gradient-to-r from-teal-500 to-sky-500 shadow-[0_0_0_4px_rgba(255,255,255,0.6)]"
                      aria-hidden
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-400">Trade mindfully. Learn effortlessly.</p>
          <p className="max-w-2xl text-[15px] leading-relaxed text-slate-600">
            Every trade tells a story — we help you read yours with clarity and steady focus.
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-3 text-sm font-semibold text-white shadow-[0_20px_55px_-30px_rgba(15,23,42,0.55)] transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Start journaling free
          </a>
        </div>
      </div>
    </section>
  )
}

