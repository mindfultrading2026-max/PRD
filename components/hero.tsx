"use client"

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, MessageCircle, Play, ShieldAlert, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { WaitlistModalTrigger } from '@/components/waitlist'

export function Hero() {
  const prefersReducedMotion = useReducedMotion() ?? false

  return (
    <section id="hero" aria-labelledby="hero-title" className="relative overflow-hidden">
      <GradientBackdrop />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-16 px-4 pb-20 pt-28 sm:gap-20 sm:px-6 lg:flex-row lg:items-start lg:gap-24 lg:px-8 lg:pb-28 lg:pt-32">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-2xl text-center lg:w-[60%] lg:text-left"
        >
          <Badge />
          <h1
            id="hero-title"
            className="mt-8 text-[46px] font-semibold leading-[1.05] tracking-tight text-slate-900 sm:text-[56px]"
          >
            Every Trade Tells a Story.
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-teal-500 via-teal-400 to-sky-400 bg-clip-text text-transparent">
              We Help You Read It — Mindfully.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg lg:text-xl">
            Learn from your trades 3× faster with zero-effort journaling, mindful AI coaching, and gentle risk reminders — built for traders who want clarity, not chaos.
          </p>
          <div className="mt-8 flex flex-col items-center gap-6 sm:items-start">
            <CallToActions />
            <div className="text-xs text-slate-500 sm:text-sm">No spreadsheets • No overwhelm • Cancel anytime</div>
          </div>
          <ComplianceLine />
        </motion.div>
        <HeroOutcomePreview prefersReducedMotion={prefersReducedMotion} />
      </div>
    </section>
  )
}

function GradientBackdrop() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 select-none bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.22),_transparent_55%)]" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,_rgba(255,255,255,0.98)_0%,_rgba(236,253,245,0.88)_36%,_rgba(219,234,254,0.82)_72%,_rgba(224,231,255,0.78)_100%)]" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-[-280px] h-[520px] bg-[radial-gradient(circle_at_top,_rgba(20,184,166,0.32),_rgba(14,165,233,0.18),_transparent_68%)] blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[720px] w-px -translate-x-1/2 bg-gradient-to-b from-teal-200/70 via-transparent to-transparent" aria-hidden />
    </>
  )
}

function Badge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-teal-200/60 bg-gradient-to-r from-teal-50/90 via-cyan-50/90 to-sky-50/90 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-teal-600 shadow-[0_12px_30px_-24px_rgba(14,116,144,0.6)]">
      <Sparkles className="h-3.5 w-3.5 text-teal-500" aria-hidden />
      Private beta for mindful traders
    </div>
  )
}

function ComplianceLine() {
  return (
    <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-teal-200/60 bg-gradient-to-r from-white/95 via-teal-50/80 to-sky-50/80 px-4 py-2 text-[13px] text-slate-500 shadow-[0_10px_30px_-22px_rgba(14,116,144,0.6)]">
      <ShieldAlert className="h-4 w-4 text-teal-500" aria-hidden />
      <span>Educational use only — not financial advice. We never provide buy/sell signals.</span>
    </div>
  )
}

function CallToActions() {
  return (
    <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-start">
      <Link
        href="#pricing"
        className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_28px_60px_-28px_rgba(15,23,42,0.65)] transition hover:from-slate-800 hover:via-slate-700 hover:to-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
      >
        Start journaling free
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
      </Link>
      <Link
        href="#analytics"
        className="inline-flex items-center gap-2 rounded-full border border-transparent bg-white/80 px-8 py-3.5 text-sm font-semibold text-slate-700 shadow-[inset_0_0_0_1px_rgba(8,47,73,0.12)] transition hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
      >
        Watch demo
        <Play className="h-4 w-4" aria-hidden />
      </Link>
      <WaitlistModalTrigger className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-white/90 px-8 py-3.5 text-sm font-semibold text-teal-600 shadow-[0_18px_50px_-30px_rgba(14,165,233,0.55)] transition hover:border-teal-300 hover:text-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500">
        Join waitlist
        <Sparkles className="h-4 w-4" aria-hidden />
      </WaitlistModalTrigger>
    </div>
  )
}

function HeroOutcomePreview({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  return (
    <motion.aside
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
      className="relative w-full max-w-[420px] lg:w-[40%]"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 rounded-[46px] bg-[radial-gradient(circle_at_top,_rgba(20,184,166,0.22),_transparent_62%)] opacity-90 blur-[1px]" aria-hidden />
      <div className="relative flex flex-col gap-6 overflow-hidden rounded-[32px] border border-white/50 bg-white/96 p-6 shadow-[0_32px_80px_-42px_rgba(15,23,42,0.45)] backdrop-blur sm:rounded-[36px] sm:p-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">Today’s mindful recap</p>
          <h3 className="mt-3 text-[22px] font-medium leading-[1.2] text-slate-900">Session snapshot</h3>
          <p className="mt-3 text-sm text-slate-500">Your trades distilled into clear insight and a single focus for tomorrow.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <DashboardCard
            title="Zero-effort journal"
            metric="3x faster"
            detail="Upload once—entries, exits, and tags are created for you."
          />
          <DashboardCard
            title="AI explains what slipped"
            metric="1 focus"
            detail="Plain-English session brief after each session."
          />
          <DashboardCard
            title="Simple, steady analytics"
            metric="5 setups"
            detail="Clean snapshot of the trades that matter."
          />
        </div>
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22, ease: 'easeOut' }}
          className="rounded-3xl border border-teal-100/80 bg-white/92 p-5 shadow-sm"
        >
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-100 text-teal-600">
              <MessageCircle className="h-5 w-5" aria-hidden />
            </span>
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-slate-900">Session brief</p>
              <p className="text-slate-600">Nice work—risk control improved 12% this week. Keep holding exits to the plan.</p>
            </div>
          </div>
        </motion.div>
        <div className="rounded-full border border-slate-200/70 bg-white/95 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
          Mindful reviews, zero overwhelm
        </div>
      </div>
    </motion.aside>
  )
}

function DashboardCard({ title, metric, detail }: { title: string; metric: string; detail: string }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/96 p-4 text-left shadow-[0_20px_45px_-36px_rgba(15,23,42,0.45)]">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-teal-50/80 via-transparent to-sky-50/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
      <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-400">{title}</p>
      <p className="mt-3 text-[18px] font-semibold text-slate-900">{metric}</p>
      <p className="mt-1 text-xs text-slate-500">{detail}</p>
    </div>
  )
}

