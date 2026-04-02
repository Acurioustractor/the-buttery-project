import { Hero } from '@/components/sections/Hero'
import { PaulKellyQuote } from '@/components/sections/PaulKellyQuote'
import { TimelinePreview } from '@/components/sections/TimelinePreview'
import { ImpactStats } from '@/components/sections/ImpactStats'
import { VoicesPreview } from '@/components/sections/VoicesPreview'
import { PodcastSection } from '@/components/sections/PodcastSection'
import { NextChapter } from '@/components/sections/NextChapter'
import { Footer } from '@/components/sections/Footer'
import { Navigation } from '@/components/ui/Navigation'

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <PaulKellyQuote />
      <TimelinePreview />
      <ImpactStats />
      <VoicesPreview />
      <PodcastSection />
      <NextChapter />
      <Footer />
    </main>
  )
}
