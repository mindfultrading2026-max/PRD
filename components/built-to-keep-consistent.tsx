"use client"

import { SectionHeading } from '@/components/section-heading'

export function WhyJournalSection() {
  return (
    <section
      id="why-journal"
      aria-labelledby="why-journal-title"
      className="relative overflow-hidden bg-white py-24"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 text-center sm:px-6">
        <SectionHeading
          eyebrow="Why journal?"
          title="Because skipping your journal leads to bigger losses."
          subtitle="A calm journal cuts noise, keeps you disciplined, and tells you when to size up."
          className="mx-auto text-center"
          titleClassName="text-[32px] sm:text-[40px]"
          subtitleClassName="text-base sm:text-lg"
        />
        <div className="space-y-6 text-left text-[15px] leading-relaxed text-slate-600 sm:text-base sm:leading-relaxed">
          <div className="space-y-2">
            <p className="font-semibold text-slate-900">Hook</p>
            <p>
              Most traders lose money because they stop journaling. Every pro you admire keeps a record. Most apps feel like work, so after two days people quit—or just rebuild the same dashboards they already have in their broker.
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-semibold text-slate-900">What’s Different</p>
            <p>
              MindfulTrading makes journaling simple and purposeful. You record your trades in minutes, get a short lesson after each session, and a weekly report that highlights what worked, what slipped, and one focus to keep you improving — without wasting your evening typing.
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-semibold text-slate-900">Why It Matters</p>
            <p>
              You stay consistent. Risk stays honest. Mistakes turn into lessons instead of habits. When your journal proves your discipline, confidence grows — and every session feels like progress, not guessing.
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-semibold text-slate-900">Ask</p>
            <p>
              If you’re tired of starting journals and dropping them by day three, this is the one built to keep you consistent. Try it for a month — it’ll help you log smarter, learn faster, and grow like the traders you look up to.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
