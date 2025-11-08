'use client'

import { Disclosure } from '@headlessui/react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useMemo } from 'react'
import clsx from 'clsx'
import { WaitlistModalTrigger } from '@/components/waitlist'

const navItems = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' }
]

export function Header() {
  const pathname = usePathname()
  const computedNav = useMemo(
    () =>
      navItems.map((item) => ({
        ...item,
        active: pathname === '/' && item.href.startsWith('#')
      })),
    [pathname]
  )

  return (
    <Disclosure
      as="header"
      className="sticky top-0 z-50 border-b border-white/40 bg-gradient-to-b from-white/90 via-white/75 to-white/65 backdrop-blur"
    >
      {({ open }) => (
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-3 py-3 sm:px-6 lg:px-8">
          <Link
            href="#hero"
            className="flex items-center gap-2 rounded-full border border-transparent px-2 py-1 transition-colors hover:border-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
            aria-label="MindfulTrading home"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-sky-500 text-lg font-bold text-white shadow-[0_18px_40px_-20px_rgba(14,165,233,0.55)]">
              MT
            </span>
            <span className="text-lg font-semibold text-slate-900">MindfulTrading</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">
            {computedNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={clsx(
                  'transition-colors hover:text-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500',
                  item.active && 'text-slate-900'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <WaitlistModalTrigger className="rounded-full border border-teal-200/80 bg-white/90 px-5 py-2 text-sm font-semibold text-teal-600 shadow-[0_16px_38px_-28px_rgba(14,165,233,0.55)] transition hover:border-teal-300 hover:text-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500">
              Join waitlist
            </WaitlistModalTrigger>
            <Link
              href="#pricing"
              className="rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white shadow-[0_18px_40px_-20px_rgba(15,23,42,0.55)] transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              Start free
            </Link>
          </div>
          <Disclosure.Button
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white/80 p-2 text-slate-600 shadow-sm transition hover:border-teal-200 hover:text-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </Disclosure.Button>
          <Disclosure.Panel className="absolute inset-x-4 top-[74px] origin-top rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-[0_20px_65px_-42px_rgba(15,23,42,0.32)] backdrop-blur lg:hidden">
            <div className="flex flex-col gap-4">
              {computedNav.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-base font-medium text-slate-700 transition hover:text-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
                >
                  {item.label}
                </Link>
              ))}
              <WaitlistModalTrigger className="rounded-full border border-teal-200 px-5 py-2 text-sm font-semibold text-teal-600 transition hover:border-teal-300 hover:text-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500">
                Join waitlist
              </WaitlistModalTrigger>
              <Link
                href="#pricing"
                className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.55)] transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                Start free
              </Link>
            </div>
          </Disclosure.Panel>
        </div>
      )}
    </Disclosure>
  )
}

