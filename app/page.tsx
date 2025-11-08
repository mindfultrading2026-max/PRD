import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { SocialProof } from '@/components/social-proof'
import { FeaturesSection } from '@/components/features'
import { HowItWorks } from '@/components/how-it-works'
import { AnalyticsPreview } from '@/components/analytics-preview'
import { Pricing } from '@/components/pricing'
import { WaitlistSection } from '@/components/waitlist'
import { WhyJournalingMatters } from '@/components/why-journaling'
import { FAQ } from '@/components/faq'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:left-1/2 focus:top-4 focus:-translate-x-1/2 focus:rounded-full focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main className="flex-1">
        <Hero />
        <SocialProof />
        <WhyJournalingMatters />
        <FeaturesSection />
        <HowItWorks />
        <AnalyticsPreview />
        <WaitlistSection />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

