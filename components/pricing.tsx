'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import { SectionHeading } from '@/components/section-heading'

const tiers = [
  {
    name: 'Starter (Beta)',
    price: '$0',
    cadence: 'No card required',
    blurb: 'Perfect if you want to try mindful journaling on a handful of trades each week.',
    perks: ['Up to 20 trades/month', 'Per-trade AI insight', 'Core analytics snapshot', 'Weekly progress summary email'],
    cta: 'Join starter beta',
    href: '#pricing',
    highlighted: false,
    accent: 'from-teal-200/70 to-teal-100/40'
  },
  {
    name: 'Pro (Mindful)',
    price: '$6.99',
    cadence: 'per month · cancel anytime',
    blurb: 'Built for active swing + day traders who want the coach, analytics, and risk guard running every session.',
    perks: [
      'Unlimited trades and notes',
      'Mindful AI coach on every session',
      'Emotion + risk analytics & guardrails',
      'Priority roadmap access and beta calls'
    ],
    cta: 'Start Pro',
    href: '#pricing',
    highlighted: true,
    badge: 'Most popular',
    accent: 'from-sky-200/80 to-sky-100/40'
  }
]

export function Pricing() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50/70 via-white to-slate-50/40 py-24 sm:py-32"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-200/70 to-transparent" aria-hidden />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Mindful Trading Support That Fits Your Budget."
          subtitle="Start free. Upgrade only when you want mindfultrading guiding every swing or session."
          className="max-w-3xl text-center lg:text-left"
          titleClassName="text-[34px] sm:text-[44px]"
          subtitleClassName="text-lg sm:text-xl"
        />
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {tiers.map((tier, index) => (
            <motion.article
              key={tier.name}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className={`relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl border border-white/70 bg-white/96 px-6 pb-8 pt-12 shadow-[0_32px_80px_-46px_rgba(15,23,42,0.38)] backdrop-blur transition duration-300 hover:shadow-[0_42px_96px_-52px_rgba(14,165,233,0.4)] ${
                tier.highlighted ? 'ring-1 ring-teal-400/40' : ''
              }`}
            >
              <div
                aria-hidden
                className={`pointer-events-none absolute inset-x-6 top-0 h-28 rounded-b-full bg-gradient-to-b ${tier.accent}`}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(115% 120% at 0% 0%, rgba(20,184,166,0.14), transparent 58%), radial-gradient(120% 120% at 100% 100%, rgba(56,189,248,0.18), transparent 58%)'
                }}
              />
              {tier.badge ? (
                <span className="absolute left-8 top-3 inline-flex rounded-full bg-slate-900/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-white">
                  {tier.badge}
                </span>
              ) : null}
              <div className="relative">
                <h3 className="text-[20px] font-semibold text-slate-900">{tier.name}</h3>
                <div className="mt-3 flex flex-wrap items-baseline gap-2">
                  <p className="text-[32px] font-semibold text-slate-900">{tier.price}</p>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-400">{tier.cadence}</p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">{tier.blurb}</p>
              </div>
              <ul className="relative space-y-3 text-sm text-slate-600">
                {tier.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2">
                    <span
                      className="mt-[6px] h-1.5 w-1.5 rounded-full bg-gradient-to-r from-teal-500 to-sky-500 shadow-[0_0_0_4px_rgba(255,255,255,0.55)]"
                      aria-hidden
                    />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={tier.href}
                className={`relative mt-auto inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  tier.highlighted
                    ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-[0_28px_68px_-40px_rgba(15,23,42,0.6)] hover:from-slate-800 hover:via-slate-700 hover:to-slate-900 focus-visible:outline-slate-900'
                    : 'border border-transparent bg-white/85 text-slate-700 shadow-[inset_0_0_0_1px_rgba(148,163,184,0.32)] hover:text-slate-900 focus-visible:outline-slate-900'
                }`}
              >
                {tier.cta}
              </Link>
            </motion.article>
          ))}
        </div>
        <div className="mt-10 rounded-3xl border border-white/70 bg-gradient-to-r from-white/95 via-teal-50/70 to-sky-50/70 px-6 py-5 text-sm text-slate-600 shadow-[0_22px_60px_-40px_rgba(15,23,42,0.25)] backdrop-blur">
          <p className="font-semibold text-slate-900">Why traders upgrade:</p>
          <p className="mt-2 leading-relaxed">
            Pro members get unlimited journaling, mindful coaching on every session, emotion and risk analytics, and direct access to
            our beta feedback calls. Your suggestions ship first.
          </p>
        </div>
        <div className="mt-8 flex flex-col items-center gap-4 text-center text-sm text-slate-500 sm:flex-row sm:justify-center">
          <p>No contracts. Upgrade or cancel anytime.</p>
          <span className="hidden h-5 w-px bg-slate-200 sm:inline" aria-hidden />
          <p>Educational use only. We never provide buy/sell signals.</p>
        </div>
      </div>
    </section>
  )
}

