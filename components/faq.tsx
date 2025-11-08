'use client'

import { motion } from 'framer-motion'
import Script from 'next/script'
import { SectionHeading } from '@/components/section-heading'

const faqs = [
  {
    question: 'Do I still need spreadsheets?',
    answer:
      'No. Export your trades or copy fills from your broker, paste them into TradeMentor, and we handle entries, exits, stops, and tags automatically.'
  },
  {
    question: 'Is this financial advice?',
    answer:
      'TradeMentor is educational. We help you review trades you already took—we never tell you what to buy or sell.'
  },
  {
    question: 'Who is the beta for right now?',
    answer:
      'Swing and day traders in stocks and options. Forex is available in beta. Futures and crypto are on the roadmap.'
  },
  {
    question: 'How does the session brief work?',
    answer:
      'After each session you get one simple brief: what slipped, what held, and the one focus for tomorrow. No walls of stats, just plain language.'
  },
  {
    question: 'What makes this different from other journals?',
    answer:
      'No manual logging, no noisy dashboards. TradeMentor gives you a clean summary, steady risk guardrails, and weekly check-ins that take minutes.'
  }
]

export function FAQ() {
  const faqStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-20 sm:py-28"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" aria-hidden />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Script id="faq-structured-data" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify(faqStructuredData)}
        </Script>
        <SectionHeading
          eyebrow="FAQ"
          title="Still Curious? We’ve Got Answers."
          subtitle="Clarity before you commit. Reach out any time if you need more detail."
          className="text-center"
          titleClassName="text-[32px] sm:text-[36px]"
          showAccent={false}
        />
        <div className="mt-10 space-y-4 sm:space-y-5">
          {faqs.map((faq, index) => (
            <motion.details
              key={faq.question}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.04 }}
              className="group overflow-hidden rounded-3xl border border-white/80 bg-white/95 px-6 py-5 shadow-[0_20px_50px_-40px_rgba(15,23,42,0.35)] backdrop-blur"
            >
              <summary className="flex cursor-pointer items-center justify-between text-left text-[18px] font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500">
                <span>{faq.question}</span>
                <span
                  aria-hidden
                  className="ml-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/90 text-white transition group-open:rotate-45 group-open:bg-teal-500"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  )
}

