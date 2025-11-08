"use client"

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/section-heading'

const comparisonPoints = [
  {
    title: 'Other journals',
    bullets: [
      'Manual typing that eats up your time',
      'Dashboards full of stats but no clear lesson',
      'Feels like homework after a long day'
    ]
  },
  {
    title: 'MindfulTrading gives you',
    bullets: [
      'Fast auto-logging — saves entries, exits, and tags for you',
      'One simple takeaway after each session, written in plain English',
      'Gentle weekly check-in that helps you stay consistent without stress'
    ]
  }
] as const

const tickerItems = ['Auto logs for you', 'One clear takeaway', 'Weekly check-in', 'Stay consistent']

export function SocialProof() {
  return (
    <section aria-label="mindfultrading comparison" className="relative overflow-hidden border-y border-white/80 bg-white/92 py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-x-[-240px] top-[-260px] h-[420px] bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_70%)] blur-3xl" aria-hidden />
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="🌱 Why traders start (and finally stick with it)"
          title="Traders Who Never Managed to Journal Are Staying Consistent with MindfulTrading."
          subtitle="They were tired of typing every trade, staring at charts, and still not knowing what to fix. Here’s how MindfulTrading makes journaling 3× easier and 10× more helpful."
          className="mx-auto max-w-3xl text-center"
          titleClassName="text-[32px] sm:text-[40px]"
          subtitleClassName="text-sm leading-relaxed text-slate-600 sm:text-base"
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {comparisonPoints.map((column) => (
            <div
              key={column.title}
              className="flex h-full flex-col gap-4 rounded-3xl border border-white/70 bg-white/95 px-6 py-6 text-left text-sm text-slate-600 shadow-[0_26px_60px_-36px_rgba(15,23,42,0.28)] backdrop-blur"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.26em] text-slate-500">{column.title}</p>
              <ul className="space-y-3">
                {column.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <blockquote className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-slate-900/95 px-8 py-6 text-center text-[15px] italic text-white shadow-[0_26px_70px_-46px_rgba(15,23,42,0.4)] sm:text-[16px]">
          “I used to quit every journal after a few days. MindfulTrading feels easy — like a quick chat with a coach.”
          <span className="mt-3 block text-xs font-semibold uppercase tracking-[0.26em] text-white/60">— Beta tester</span>
        </blockquote>
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Journaling isn’t about typing — it’s about learning from your trades. MindfulTrading helps you do that 3× faster and finally build the habit that grows your edge.
          </p>
          <a
            href="#waitlist"
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-3 text-sm font-semibold text-white shadow-[0_24px_60px_-40px_rgba(15,23,42,0.55)] transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Start your first calm journal today →
          </a>
        </div>
        <div className="overflow-hidden">
          <motion.div
            className="flex min-w-max items-center gap-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          >
            {[...tickerItems, ...tickerItems].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="inline-flex items-center gap-2 rounded-full border border-transparent bg-white/90 px-4 py-2 text-slate-600 shadow-[0_12px_32px_-24px_rgba(14,165,233,0.35)]"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-teal-500 to-sky-500 shadow-[0_0_0_3px_rgba(255,255,255,0.6)]"
                  aria-hidden
                />
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

