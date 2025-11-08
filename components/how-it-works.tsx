"use client"

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/section-heading'

const steps = [
  {
    label: 'Step 1',
    title: 'Log trades in seconds',
    description: 'Paste your fills or upload a simple file. Entries, exits, and stops are saved automatically—no spreadsheets needed.',
    microCopy: 'Start the review without admin.',
    metric: 'Upload → done'
  },
  {
    label: 'Step 2',
    title: 'Read your session brief',
    description: 'After each session you get one clear takeaway: what slipped, what held, and what to focus on tomorrow.',
    microCopy: 'One note. Not a wall of stats.',
    metric: '1 clear focus'
  },
  {
    label: 'Step 3',
    title: 'See your edge at a glance',
    description: 'Win rate, risk/reward, and best setups show up in one simple view you can skim in under a minute.',
    microCopy: 'Clarity without dashboards.',
    metric: 'Overview ready'
  },
  {
    label: 'Step 4',
    title: 'Stay within your plan',
    description: 'Gentle sizing help and daily loss nudges keep you steady before emotion takes over.',
    microCopy: 'Accountability without alarms.',
    metric: 'Guardrails on'
  }
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-20 sm:py-24"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-x-[-220px] top-[-260px] h-[440px] bg-[radial-gradient(circle_at_top,_rgba(20,184,166,0.18),_transparent_72%)] blur-3xl" aria-hidden />
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 sm:gap-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="From Trade to Takeaway in Four Easy Steps."
          subtitle="No spreadsheets. No noisy dashboards. Just a steady review before the next bell."
          className="max-w-3xl text-center lg:text-left"
          titleClassName="text-[34px] sm:text-[44px]"
          subtitleClassName="text-lg sm:text-xl"
        />
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.05 }}
              className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-white/70 bg-white/95 p-6 text-left shadow-[0_28px_70px_-40px_rgba(15,23,42,0.3)] backdrop-blur transition duration-300 hover:shadow-[0_38px_90px_-46px_rgba(14,165,233,0.38)]"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(115% 120% at 0% 0%, rgba(20,184,166,0.15), transparent 58%), radial-gradient(115% 120% at 100% 100%, rgba(56,189,248,0.18), transparent 58%)'
                }}
              />
              <div className="text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-400">{step.label}</div>
              <h3 className="text-[20px] font-semibold text-slate-900">{step.title}</h3>
              <p className="text-[15px] leading-relaxed text-slate-600">{step.description}</p>
              <div className="rounded-2xl border border-white/70 bg-gradient-to-r from-teal-50/90 via-white/90 to-sky-50/90 px-4 py-2 text-sm font-semibold text-slate-700 shadow-[0_10px_28px_-20px_rgba(14,165,233,0.35)]">
                {step.metric}
              </div>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-400">{step.microCopy}</p>
            </motion.article>
          ))}
        </div>
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-400">Ready to try it?</p>
          <p className="max-w-2xl text-[15px] leading-relaxed text-slate-600">
            Journal in minutes, read one brief note, and walk away with tomorrow’s plan already set.
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-8 py-3 text-sm font-semibold text-white shadow-[0_28px_60px_-30px_rgba(15,23,42,0.62)] transition hover:from-slate-800 hover:via-slate-700 hover:to-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Start journaling free
          </a>
        </div>
      </div>
    </section>
  )
}

