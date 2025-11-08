"use client"

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/section-heading'

const insightTiles = [
  {
    title: 'One simple overview',
    description: 'Check win rate, risk/reward, and top setups in under a minute.'
  },
  {
    title: 'Find the patterns fast',
    description: 'Filter by setup, timeframe, or tag without building reports or spreadsheets.'
  },
  {
    title: 'Track progress gently',
    description: 'Watch your equity trend and weekly focus update without noisy alerts.'
  },
  {
    title: 'Know what to fix next',
    description: 'Each session ends with one AI insight so you know what to fix next.'
  }
]

export function AnalyticsPreview() {
  return (
    <section
      id="analytics"
      aria-labelledby="analytics-title"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-20 sm:py-24"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-x-[-220px] top-[-280px] h-[540px] bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.22),_transparent_70%)] blur-3xl" aria-hidden />
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:gap-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Analytics preview"
          title="See Your Performance Without the Clutter."
          subtitle="One clean dashboard, a few stats that matter, and a short session brief after the bell."
          className="max-w-4xl text-center lg:text-left"
          titleClassName="text-[34px] sm:text-[44px]"
          subtitleClassName="text-lg sm:text-xl"
        />
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-4xl"
        >
          <div className="absolute inset-0 -z-10 rounded-[32px] bg-gradient-to-br from-teal-200/35 via-white to-sky-200/35 blur-3xl" aria-hidden />
          <div className="relative overflow-hidden rounded-[28px] border border-white/60 bg-white/95 p-8 shadow-[0_36px_90px_-50px_rgba(15,23,42,0.45)] backdrop-blur">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 hover:opacity-100"
              style={{
                background:
                  'radial-gradient(110% 120% at 0% 0%, rgba(20,184,166,0.16), transparent 60%), radial-gradient(120% 120% at 100% 100%, rgba(56,189,248,0.18), transparent 62%)'
              }}
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <AnalyticsStat label="Win rate" value="64%" detail="Last 30 sessions" />
              <AnalyticsStat label="Risk / reward" value="1.9x" detail="Rolling average" />
              <AnalyticsStat label="Top setup" value="Breakout pullback" detail="+3.4R this week" />
              <AnalyticsStat label="Weekly focus" value="Let winners run" detail="Hold for confirmation" />
            </div>
            <div className="mt-8 space-y-3 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Session recap</p>
              <p>
                After today’s session we noticed you tightened exits early when volume dipped. The brief suggests holding for the first pullback candle before closing.
              </p>
            </div>
          </div>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {insightTiles.map((tile, index) => (
            <motion.article
              key={tile.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.05 }}
              className="group relative flex h-full flex-col gap-3 overflow-hidden rounded-3xl border border-white/80 bg-white/95 p-6 text-left shadow-[0_22px_55px_-36px_rgba(15,23,42,0.28)] backdrop-blur transition duration-300 hover:shadow-[0_34px_80px_-44px_rgba(14,165,233,0.4)]"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(110% 120% at 0% 0%, rgba(20,184,166,0.16), transparent 58%), radial-gradient(110% 120% at 100% 100%, rgba(56,189,248,0.18), transparent 58%)'
                }}
              />
              <h3 className="text-[16px] font-semibold text-slate-900">{tile.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{tile.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function AnalyticsStat({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/96 px-5 py-4 shadow-[0_20px_45px_-38px_rgba(15,23,42,0.4)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: 'linear-gradient(135deg, rgba(20,184,166,0.18) 0%, rgba(56,189,248,0.16) 100%)'
        }}
      />
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-400">{label}</p>
      <p className="mt-3 text-[20px] font-semibold text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{detail}</p>
    </div>
  )
}

