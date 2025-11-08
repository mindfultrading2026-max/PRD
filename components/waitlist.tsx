"use client"

import { Fragment, type FormEvent, type ReactNode, useMemo, useState } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const questions = [
  {
    id: 'tradingStyle',
    question: 'How do you trade most days?',
    options: ['Swing trader', 'Day trader', 'Blend both']
  },
  {
    id: 'journalState',
    question: 'Where do you log trades right now?',
    options: ['Spreadsheet', 'Notebook/app', 'I don’t journal yet']
  },
  {
    id: 'sessionFrustration',
    question: 'What frustrates you most about reviews?',
    options: ['Takes too long', 'Nothing stands out', 'Too many stats']
  },
  {
    id: 'growthGoal',
    question: 'What milestone are you chasing next?',
    options: ['Stay consistent', 'Sharpen risk discipline', 'Scale size confidently']
  },
  {
    id: 'timeline',
    question: 'How soon do you want to start using MindfulTrading?',
    options: ['This month', 'In a couple of months', 'Just exploring']
  }
] as const

type Answers = Record<(typeof questions)[number]['id'], string>

export function WaitlistModalTrigger({
  className,
  children,
  prefillEmail
}: {
  className?: string
  children: ReactNode
  prefillEmail?: string
}) {
  const initialAnswers = useMemo(
    () =>
      questions.reduce<Answers>((acc, question) => {
        acc[question.id] = ''
        return acc
      }, {} as Answers),
    []
  )
  const [answers, setAnswers] = useState<Answers>(initialAnswers)
  const [email, setEmail] = useState(prefillEmail ?? '')
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [emailError, setEmailError] = useState(false)
  const [step, setStep] = useState<-1 | 0 | 1 | 2 | 3 | 4>(-1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const unanswered = questions.filter((question) => !answers[question.id])
  const disabled = !email || unanswered.length > 0

  function closeAndReset() {
    setOpen(false)
    setTimeout(() => {
      setAnswers({ ...initialAnswers })
      setEmail(prefillEmail ?? '')
      setSubmitted(false)
      setEmailError(false)
      setStep(-1)
      setIsSubmitting(false)
      setSubmitError(null)
    }, 200)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (disabled || isSubmitting) {
      if (!email) {
        setEmailError(true)
      }
      return
    }

    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, answers })
      })

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null
        throw new Error(data?.error ?? 'Something went wrong. Please try again.')
      }

      setSubmitted(true)
      setTimeout(() => {
        closeAndReset()
      }, 1400)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong. Please try again.'
      setSubmitError(message)
      setIsSubmitting(false)
    }
  }

  function goToEmailStep() {
    setStep(-1)
  }

  function goToNext(questionId: keyof Answers) {
    if (step === -1) {
      if (!email) {
        setEmailError(true)
        return
      }
      setEmailError(false)
      setStep(0)
      return
    }

    if (!answers[questionId]) {
      return
    }

    setStep((prev) => (prev < questions.length - 1 ? ((prev + 1) as typeof step) : prev))
  }

  function goToPrevious() {
    if (step === 0) {
      goToEmailStep()
      return
    }

    setStep((prev) => (prev > 0 ? ((prev - 1) as typeof step) : prev))
  }

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          setEmail(prefillEmail ?? '')
          setEmailError(false)
          setAnswers({ ...initialAnswers })
          setSubmitted(false)
          setStep(-1)
          setOpen(true)
        }}
      >
        {children}
      </button>

      <Transition show={open} as={Fragment}>
        <Dialog as="div" className="relative z-[120]" onClose={closeAndReset}>
          <Transition.Child
            as={Fragment}
            enter="duration-200 ease-out"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="duration-150 ease-in"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-slate-900/45 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto px-4 py-10 sm:px-6">
            <div className="mx-auto flex max-w-2xl items-start justify-center">
              <Transition.Child
                as={Fragment}
                enter="duration-200 ease-out"
                enterFrom="opacity-0 translate-y-12 scale-95"
                enterTo="opacity-100 translate-y-0 scale-100"
                leave="duration-150 ease-in"
                leaveFrom="opacity-100 translate-y-0 scale-100"
                leaveTo="opacity-0 translate-y-6 scale-95"
              >
                <Dialog.Panel className="relative w-full overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_48px_120px_-60px_rgba(15,23,42,0.35)]">
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="relative flex flex-col gap-8 px-6 pb-8 pt-6 sm:px-8"
                  >
                    <button
                      type="button"
                      onClick={closeAndReset}
                      className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/70 bg-white/90 text-slate-500 shadow-sm transition hover:text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
                      aria-label="Close waitlist form"
                    >
                      <X className="h-4 w-4" aria-hidden />
                    </button>

                    <div className="space-y-2 pr-10">
                      <Dialog.Title className="text-[22px] font-semibold leading-tight text-slate-900">
                        Join the mindfultrading waitlist
                      </Dialog.Title>
                      <p className="text-sm leading-relaxed text-slate-600">Short quiz so we can tailor onboarding. We’ll reach out personally with your invite.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                      {step === -1 ? (
                        <div className="space-y-5">
                          <div className="space-y-3">
                            <label htmlFor="waitlist-email" className="text-sm font-semibold text-slate-700">
                              Contact email <span className="text-teal-500">*</span>
                            </label>
                            <input
                              id="waitlist-email"
                              name="email"
                              type="email"
                              value={email}
                              onChange={(event) => {
                                setEmail(event.target.value)
                                setEmailError(false)
                              }}
                              placeholder="you@mindfultrading.co"
                              required
                              className={`w-full rounded-2xl border ${emailError ? 'border-rose-300' : 'border-slate-200'} bg-white px-4 py-3 text-sm text-slate-700 shadow-sm transition placeholder:text-slate-400 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200`}
                            />
                            {emailError ? <p className="text-xs text-rose-500">Please enter your email to continue.</p> : null}
                            {submitError ? <p className="text-xs text-rose-500">{submitError}</p> : null}
                          </div>
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() => goToNext(questions[0].id)}
                              disabled={isSubmitting}
                              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-[0_20px_50px_-30px_rgba(15,23,42,0.5)] transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-70"
                            >
                              Start quiz
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-slate-400">
                            <span>
                              Question {step + 1} of {questions.length}
                            </span>
                            <span>{Math.round(((step + 1) / questions.length) * 100)}% complete</span>
                          </div>
                          <fieldset className="space-y-4 rounded-2xl border border-slate-200 bg-white px-4 py-5 shadow-sm">
                            <legend className="text-sm font-semibold text-slate-800">{questions[step].question}</legend>
                            <div className="space-y-2">
                              {questions[step].options.map((option) => (
                                <label
                                  key={option}
                                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 text-sm transition ${
                                    answers[questions[step].id] === option
                                      ? 'border-slate-900/60 bg-slate-900/5 text-slate-900'
                                      : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name={questions[step].id}
                                    value={option}
                                    checked={answers[questions[step].id] === option}
                                    onChange={(event) =>
                                      setAnswers((prev) => ({
                                        ...prev,
                                        [questions[step].id]: event.target.value
                                      }))
                                    }
                                    className="h-4 w-4 border-slate-300 text-teal-500 focus:ring-teal-200"
                                    required
                                  />
                                  {option}
                                </label>
                              ))}
                            </div>
                          </fieldset>
                          <div className="flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={goToPrevious}
                              className="inline-flex items-center justify-center rounded-full border border-slate-200/80 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-teal-200 hover:text-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
                            >
                              {step === 0 ? 'Back' : 'Previous'}
                            </button>
                            {step === questions.length - 1 ? (
                              <button
                                type="submit"
                                disabled={submitted || !answers[questions[step].id] || isSubmitting}
                                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-[0_30px_70px_-40px_rgba(15,23,42,0.6)] transition hover:from-slate-800 hover:via-slate-700 hover:to-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-80"
                              >
                                {submitted ? 'Thanks — you’re on the list!' : isSubmitting ? 'Submitting…' : 'Submit & join waitlist'}
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => goToNext(questions[step].id)}
                                disabled={!answers[questions[step].id] || isSubmitting}
                                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-[0_26px_60px_-36px_rgba(15,23,42,0.6)] transition hover:from-slate-800 hover:via-slate-700 hover:to-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-70"
                              >
                                Next
                              </button>
                            )}
                          </div>
                          {submitError ? <p className="text-xs text-rose-500">{submitError}</p> : null}
                        </>
                      )}
                    </form>
                  </motion.div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}

const waitlistValueProps = [
  {
    title: '3× faster recaps',
    description: 'Auto-capture entries, exits, and notes so reviews start ready to read.'
  },
  {
    title: '10× clearer focus',
    description: 'One session brief per trade day—no dashboard sprawl, just next steps.'
  },
  {
    title: '1 plan for tomorrow',
    description: 'Finish with a coach-style takeaway and a single risk cue for tomorrow.'
  }
] as const

export function WaitlistSection() {
  const [email, setEmail] = useState('')

  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-title"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-x-[-260px] top-[-280px] h-[520px] bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.24),_transparent_72%)] blur-3xl" aria-hidden />
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:gap-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Waitlist"
          title="Join the Beta That Keeps Reviews Short and Sharp."
          subtitle="Drop your email to reserve a spot. When the beta opens you’ll get a tailored invite and quick walkthrough."
          className="max-w-3xl text-center lg:text-left"
          titleClassName="text-[34px] sm:text-[44px]"
          subtitleClassName="text-lg sm:text-xl"
        />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,1fr)]">
          <div className="grid gap-4 sm:grid-cols-3">
            {waitlistValueProps.map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/70 bg-white/95 px-5 py-5 text-left shadow-[0_24px_60px_-44px_rgba(15,23,42,0.32)] backdrop-blur">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-500">{item.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/96 p-6 shadow-[0_32px_80px_-48px_rgba(15,23,42,0.4)] backdrop-blur">
            <label htmlFor="waitlist-inline-email" className="text-sm font-semibold text-slate-700">
              Email
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="waitlist-inline-email"
                type="email"
                placeholder="you@mindfultrading.co"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-2xl border border-slate-200/70 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm transition placeholder:text-slate-400 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-200"
              />
              <WaitlistModalTrigger
                prefillEmail={email}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-[0_28px_68px_-42px_rgba(15,23,42,0.6)] transition hover:from-slate-800 hover:via-slate-700 hover:to-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                Join waitlist
              </WaitlistModalTrigger>
            </div>
            <p className="text-xs text-slate-500">No spam — just your invite and a short quiz to personalize the experience.</p>
            <p className="text-xs text-slate-500">
              Have a question? Email <a className="underline decoration-teal-400 decoration-2 underline-offset-4" href="mailto:hello@mindfultrading.co">hello@mindfultrading.co</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

