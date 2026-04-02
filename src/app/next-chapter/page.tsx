'use client'

import { Navigation } from '@/components/ui/Navigation'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Footer } from '@/components/sections/Footer'

const VISION_PILLARS = [
  {
    title: 'World-Class Facilities',
    description: 'Transform the historic Binna Burra site into a purpose-built therapeutic campus — modern clinical spaces, accessible accommodation, and healing environments that honour the factory\'s heritage.',
    image: '/brand/icon-facilities.png',
  },
  {
    title: 'Expanded Residential Capacity',
    description: 'Currently constrained by ageing infrastructure, the new build will increase residential beds and create dedicated detox facilities — ending the wait that costs lives.',
    image: '/brand/icon-residential.png',
  },
  {
    title: 'Innovation & Research Hub',
    description: 'A centre for therapeutic community research, training the next generation of clinicians and contributing to global evidence on addiction recovery.',
    image: '/brand/icon-research.png',
  },
  {
    title: 'Community & Cultural Space',
    description: 'Arts programs, community gardens, cultural gathering spaces — maintaining the deep integration with the Northern Rivers community that has defined The Buttery for 50 years.',
    image: '/brand/icon-community.png',
  },
  {
    title: 'Digital Storytelling',
    description: 'Powered by Empathy Ledger, capturing and sharing stories of recovery to inspire hope, reduce stigma, and build the case for long-term investment in rehabilitation.',
    image: '/brand/icon-storytelling.png',
  },
  {
    title: 'Climate Resilience',
    description: 'Building for the realities of the Northern Rivers climate — flood-resilient infrastructure and expanded Safe Haven capacity for future disaster response.',
    image: '/brand/icon-climate.png',
  },
]

const WAYS_TO_HELP = [
  { title: 'Donate', description: 'Direct financial contribution to the capital campaign.', cta: 'Make a Donation' },
  { title: 'Share Your Story', description: 'Add your voice to the archive — staff, alumni, family, community.', cta: 'Tell Your Story' },
  { title: 'Corporate Partnership', description: 'Align your organisation with 50 years of impact.', cta: 'Partner With Us' },
  { title: 'Spread the Word', description: 'Share this site with someone who needs to see it.', cta: 'Share' },
]

export default function NextChapterPage() {
  return (
    <main>
      <Navigation />

      {/* Cinematic Hero — aspirational, forward-looking */}
      <section className="relative h-[70vh] min-h-[500px] flex flex-col justify-end overflow-hidden">
        {/* Background — Northern Rivers landscape (same as home but different treatment) */}
        <div
          className="absolute inset-0 bg-cover bg-bottom"
          style={{ backgroundImage: 'url(/brand/hero-landscape.png)' }}
        />
        {/* Gradient — reversed: transparent left, heavier right for future-facing feel */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(10,10,9,0.3) 0%, rgba(10,10,9,0.6) 40%, rgba(10,10,9,0.9) 80%, rgba(10,10,9,0.95) 100%)',
          }}
        />
        {/* Gold-tinted atmosphere for aspiration */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 70% 70%, rgba(196,163,90,0.08) 0%, transparent 60%)',
        }} />
        {/* Bottom vignette */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to top, rgba(10,10,9,0.9) 0%, transparent 40%)',
        }} />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-8 md:px-20 pb-16 md:pb-24 pt-32">
          <a href="/" className="text-parchment/40 text-xs font-body tracking-wider uppercase hover:text-parchment/60 transition-colors mb-12 inline-block">
            ← Back to Home
          </a>
          <div className="max-w-2xl md:ml-auto md:mr-0">
            <p className="text-[#C4A35A] text-[10px] md:text-xs font-body tracking-[0.4em] uppercase mb-5">
              The Next Chapter
            </p>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-[100px] font-bold italic text-parchment leading-[1.05] tracking-tight mb-6">
              Building the<br />
              Future of<br />
              Recovery
            </h1>
            <p className="text-parchment/50 text-lg md:text-xl font-body font-light max-w-xl leading-relaxed">
              For over 50 years, The Buttery has transformed lives from a converted butter factory.
              Now it&apos;s time to build something that matches the scale of the work.
            </p>
          </div>
        </div>

        {/* Floating — left side quote (reversed from other pages) */}
        <div className="hidden lg:block absolute left-20 bottom-28 z-10 max-w-xs">
          <p className="font-heading text-xl italic text-parchment/[0.08] leading-relaxed">
            &ldquo;In a silvertop<br />to her door&rdquo;
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-parchment/20 animate-pulse" />
        </div>
      </section>

      {/* The Challenge */}
      <section className="bg-parchment py-24 md:py-32">
        <div className="max-w-[1000px] mx-auto px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <div>
                <p className="text-teal text-xs font-body tracking-[0.25em] uppercase mb-3">
                  The Challenge
                </p>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal leading-tight">
                  Why Now?
                </h2>
              </div>
              <div className="space-y-6">
                <p className="text-buttery-grey text-base font-body leading-relaxed">
                  The Buttery&apos;s residential facility — the heart of its Therapeutic Community — operates
                  from infrastructure that is over a century old. The site that once churned butter now
                  struggles with basic utilities. A regulated bore provides water of uncertain viability.
                  The ageing buildings directly constrain how many people can receive treatment.
                </p>
                <p className="text-buttery-grey text-base font-body leading-relaxed">
                  Meanwhile, demand has never been higher. People die waiting for rehab. Drug and alcohol
                  residential beds receive roughly $40,000 per bed per year — less than half the funding
                  of comparable mental health services. The Buttery can&apos;t provide detox on-site, creating
                  a fatal barrier to treatment entry.
                </p>
                <p className="text-charcoal text-base font-body font-medium leading-relaxed">
                  The next chapter isn&apos;t about growth for its own sake. It&apos;s about removing the physical
                  barriers that stand between desperate people and the care that could save their lives.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* The Vision — with iron texture */}
      <section className="relative bg-charcoal py-24 md:py-32 overflow-hidden">
        {/* Corrugated iron texture — the factory heritage */}
        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
          style={{ backgroundImage: 'url(/brand/texture-iron.png)', backgroundSize: '300px' }}
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-8 md:px-20">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-teal text-xs font-body tracking-[0.25em] uppercase mb-3">
                The Vision
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-parchment">
                Six Pillars of the Build
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {VISION_PILLARS.map((pillar, i) => (
              <ScrollReveal key={pillar.title} delay={i * 100}>
                <div className="bg-buttery-black p-8 h-full">
                  <img src={pillar.image} alt="" className="w-14 h-14 mb-5 opacity-70" />
                  <h3 className="font-heading text-xl font-bold text-parchment mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-parchment/50 text-sm font-body font-light leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-teal py-24 md:py-32">
        <div className="max-w-[900px] mx-auto px-8 text-center">
          <ScrollReveal>
            <blockquote className="font-heading text-3xl md:text-4xl font-normal italic text-parchment leading-snug mb-8">
              &ldquo;Supporting one person — we don&apos;t exist in isolation. We exist in our families,
              our communities, our connections with each other. The trickle-on from that is
              changing lives.&rdquo;
            </blockquote>
            <p className="text-parchment/70 text-sm font-body tracking-[0.15em] uppercase">
              — Annalise Mavay, Regional Manager
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* The Ripple Effect */}
      <section className="bg-parchment py-24 md:py-32">
        <div className="max-w-[1000px] mx-auto px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-teal text-xs font-body tracking-[0.25em] uppercase mb-3">
                The Ripple Effect
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal mb-6">
                One Person is the Centre<br />of an Entire Community
              </h2>
              <p className="text-buttery-grey text-base font-body font-light max-w-2xl mx-auto leading-relaxed">
                Recovery doesn&apos;t just change one life. It rebuilds families, strengthens workforces,
                reduces pressure on emergency services, and creates people who inspire others to
                seek help. Every dollar invested in residential rehabilitation generates returns
                across the entire social fabric.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { stat: '30–40%', label: 'of residents enter from the justice system' },
              { stat: '$40K', label: 'per bed/year — half the mental health equivalent' },
              { stat: '76%', label: 'TC completion rate' },
              { stat: '85%', label: 'would recommend the program' },
            ].map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 100}>
                <div className="bg-warm-white p-6">
                  <p className="font-heading text-3xl font-bold text-teal mb-2">{item.stat}</p>
                  <p className="text-buttery-grey text-xs font-body leading-relaxed">{item.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section className="bg-buttery-black py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-teal text-xs font-body tracking-[0.25em] uppercase mb-3">
                Get Involved
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-parchment">
                Join the Build
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WAYS_TO_HELP.map((way, i) => (
              <ScrollReveal key={way.title} delay={i * 100}>
                <div className="border border-parchment/10 p-8 h-full flex flex-col">
                  <h3 className="font-heading text-xl font-bold text-parchment mb-3">
                    {way.title}
                  </h3>
                  <p className="text-parchment/50 text-sm font-body font-light leading-relaxed flex-1 mb-6">
                    {way.description}
                  </p>
                  <button className="w-full bg-teal text-parchment text-xs font-body tracking-[0.15em] uppercase py-3 hover:bg-teal-dark transition-colors">
                    {way.cta}
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={400}>
            <div className="text-center mt-16">
              <p className="text-parchment/30 text-sm font-body">
                The Buttery Limited — ABN 53 130 812 994 — Registered Charity & Deductible Gift Recipient
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
