'use client'

import Link from 'next/link'

export function Footer() {
  return (
    <footer className="relative border-t border-white/60 bg-gradient-to-b from-white via-slate-50 to-white py-12 backdrop-blur">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-200/60 to-transparent" aria-hidden />
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-4 text-center text-sm text-slate-600 sm:px-6">
        <Link
          href="#hero"
          className="flex items-center gap-2 rounded-full border border-transparent px-2 py-1 transition-colors hover:border-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
          aria-label="MindfulTrading home"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-sky-500 text-lg font-bold text-white shadow-[0_18px_40px_-24px_rgba(14,165,233,0.55)]">
            MT
          </span>
          <span className="text-base font-semibold text-slate-900">MindfulTrading</span>
        </Link>
        <p className="max-w-lg text-[13px] leading-relaxed text-slate-600">
          Effortless journaling, gentle coaching, and clear analytics for swing and day traders who want mindful improvement.
        </p>
        <a
          href="mailto:hello@mindfultrading.co"
          className="inline-flex items-center gap-2 rounded-full border border-teal-200/60 bg-white/90 px-5 py-2 text-[13px] font-semibold text-teal-600 shadow-[0_14px_36px_-28px_rgba(14,165,233,0.55)] transition hover:border-teal-300 hover:text-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
        >
          Contact us · hello@mindfultrading.co
        </a>
        <div className="flex flex-col items-center gap-2 text-[11px] text-slate-500">
          <p>Educational use only — never financial advice.</p>
          <p className="uppercase tracking-[0.22em]">© {new Date().getFullYear()} MindfulTrading Labs</p>
        </div>
      </div>
    </footer>
  )
}
