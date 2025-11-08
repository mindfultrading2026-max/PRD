"use client"

import { SectionHeading } from '@/components/section-heading'

export function WhyJournalingMatters() {
  return (
    <section
      id="why-journaling"
      aria-labelledby="why-journaling-title"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-x-[-260px] top-[-320px] h-[520px] bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.18),_transparent_70%)] blur-3xl" aria-hidden />
      <div className="mx-auto flex max-w-4xl flex-col gap-10 px-4 sm:gap-12 sm:px-6">
        <SectionHeading
          eyebrow="Why journal?"
          title="Winning Traders Journal. Most Others Stop."
          subtitle="Most traders lose money because they give up on their journal. MindfulTrading makes it simple so you can keep the habit going."
          className="mx-auto max-w-3xl text-center"
          titleClassName="text-[34px] sm:text-[44px]"
          subtitleClassName="text-base sm:text-lg"
        />

        <div className="rounded-[32px] border border-white/70 bg-white/95 p-6 shadow-[0_36px_90px_-48px_rgba(15,23,42,0.35)] backdrop-blur sm:rounded-[36px] sm:p-12">
          <div className="space-y-6 text-left text-[16px] leading-relaxed text-slate-700 sm:text-[17px] sm:leading-relaxed">
            <p className="text-[18px] font-medium text-slate-900 sm:text-[20px]">
              You already know journaling matters. But most apps feel like homework. Two days in you stop, and you’re back to guessing with only your broker screen for help.
            </p>
            <p>
              MindfulTrading keeps it light. Your trades are saved in minutes, you get one short lesson after each session, and once a week we send a simple summary with what worked, what slipped, and one thing to focus on next.
            </p>
            <blockquote className="rounded-3xl border border-slate-200 bg-slate-900/95 px-6 py-6 text-left text-[17px] italic text-white shadow-[0_26px_70px_-46px_rgba(15,23,42,0.4)]">
              “I finally stuck with journaling for a full month. The reminders felt like help, not pressure.”
              <span className="mt-3 block text-xs font-semibold uppercase tracking-[0.26em] text-white/60">MindfulTrading beta tester</span>
            </blockquote>
            <p>
              That rhythm keeps you on track. Your risk stays in check. Mistakes turn into lessons instead of bad habits. When your journal shows you’re steady, you trust yourself—and every session feels like progress.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-slate-500">
            <span className="rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-[11px]">Logs for you</span>
            <span className="rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-[11px]">Weekly reminder</span>
            <span className="rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-[11px]">One lesson a day</span>
          </div>

          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Want to journal past day three? Give MindfulTrading a month and feel what a steady habit does for your trading.
            </p>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-3 text-sm font-semibold text-white shadow-[0_28px_68px_-40px_rgba(15,23,42,0.55)] transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              Start mindful journaling
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

