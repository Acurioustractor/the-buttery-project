'use client'

import { Navigation } from '@/components/ui/Navigation'
import { Footer } from '@/components/sections/Footer'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { PROGRAMS } from '@/data/timeline'

const STATS = [
  { value: '10,000+', label: 'Residential admissions' },
  { value: '20,000+', label: 'Community clients' },
  { value: '18,500', label: 'Crisis counselling hours' },
  { value: '76%', label: 'Completion rate' },
  { value: '50+', label: 'Years of service' },
  { value: '18', label: 'Programs & services' },
  { value: '128', label: 'Staff members' },
  { value: '50%', label: 'Lived experience staff' },
]

const PROGRAM_TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  residential: { bg: 'bg-teal/15', text: 'text-teal' },
  community: { bg: 'bg-[#2D8B6F]/15', text: 'text-[#2D8B6F]' },
  'mental-health': { bg: 'bg-[#4A6FA5]/15', text: 'text-[#4A6FA5]' },
  support: { bg: 'bg-[#D4A574]/15', text: 'text-[#D4A574]' },
  crisis: { bg: 'bg-[#C44A4A]/15', text: 'text-[#C44A4A]' },
  enterprise: { bg: 'bg-[#C4A35A]/15', text: 'text-[#C4A35A]' },
}

const PROGRAM_TYPE_LABELS: Record<string, string> = {
  residential: 'Residential',
  community: 'Community',
  'mental-health': 'Mental Health',
  support: 'Support',
  crisis: 'Crisis Response',
  enterprise: 'Social Enterprise',
}

const SERVICE_LOCATIONS = [
  'Binna Burra (Residential Campus)',
  'Bangalow',
  'Lismore',
  'Murwillumbah',
  'Mullumbimby',
  'Tweed Heads',
  'Kempsey',
  'Port Macquarie',
  'Nobbys Creek (The Buttery Private)',
]

const SAFE_HAVEN_STATS = [
  { value: '18,500+', label: 'Counselling hours delivered' },
  { value: '19,000', label: 'Individuals supported' },
  { value: '3', label: 'Hub locations' },
  { value: '26%', label: 'Utilisation increase' },
]

const RESEARCH_STUDIES = [
  {
    title: 'NDARC Technical Report TR.018',
    period: '1978–1992',
    description: 'National Drug and Alcohol Research Centre longitudinal study of The Buttery\'s therapeutic community outcomes over 14 years.',
  },
  {
    title: 'Prangley / University of Wollongong Study',
    period: '2018',
    description: 'Tarran Prangley\'s research showing recovery encompasses far more than abstinence — self-worth, employment, and community reintegration.',
  },
  {
    title: 'Safe Haven Evaluation',
    period: '2025',
    description: 'Comprehensive evaluation of the Safe Haven crisis hub model deployed across the Northern Rivers following the 2022 floods.',
  },
  {
    title: 'TC Participant Outcomes',
    period: '2025',
    description: 'Current outcomes data from the residential Therapeutic Community program, tracking completion rates, employment, and wellbeing.',
  },
]

export default function ImpactPage() {
  return (
    <main className="bg-parchment min-h-screen">
      <Navigation />

      {/* Cinematic Hero — Safe Haven / flood response */}
      <section className="relative h-[60vh] min-h-[450px] flex flex-col justify-end overflow-hidden">
        {/* Background — Safe Haven hub */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/brand/hero-safehaven.png)' }}
        />
        {/* Gradient overlay — heavier for readability over busy photo */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(10,10,9,0.95) 0%, rgba(10,10,9,0.82) 35%, rgba(10,10,9,0.55) 65%, rgba(10,10,9,0.35) 100%)',
          }}
        />
        {/* Bottom vignette for text */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to top, rgba(10,10,9,0.9) 0%, transparent 40%)',
        }} />
        {/* Subtle teal tint in bottom-left corner */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 10% 90%, rgba(0,146,185,0.08) 0%, transparent 50%)',
        }} />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-8 md:px-20 pb-16 md:pb-24 pt-32">
          <div className="max-w-2xl">
            <p className="text-teal text-[10px] md:text-xs font-body tracking-[0.4em] uppercase mb-5">
              The Impact
            </p>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-[100px] font-bold italic text-parchment leading-[1.05] tracking-tight mb-6">
              What Recovery<br />Looks Like
            </h1>
            <p className="text-parchment/50 text-lg md:text-xl font-body font-light max-w-xl leading-relaxed">
              Fifty years of evidence. Thousands of lives rebuilt.
              A model the research keeps validating.
            </p>
          </div>
        </div>

        {/* Floating stat — right side */}
        <div className="hidden lg:block absolute right-20 bottom-24 z-10">
          <p className="font-heading text-6xl font-bold text-parchment/[0.07] leading-none">10,000+</p>
          <p className="text-parchment/[0.07] text-xs font-body tracking-widest uppercase mt-1 text-right">lives rebuilt</p>
        </div>
      </section>

      {/* Big Stats */}
      <section className="bg-charcoal py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {STATS.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 80}>
                <div className="text-center md:text-left">
                  <p className="font-heading text-3xl md:text-4xl lg:text-5xl text-parchment font-bold">
                    {stat.value}
                  </p>
                  <p className="text-parchment/50 font-body text-sm mt-2">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <ScrollReveal>
            <p className="text-teal text-[11px] font-body font-medium tracking-[0.3em] uppercase mb-4">
              Programs & Services
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-buttery-black font-bold mb-4">
              18 Programs. One Mission.
            </h2>
            <p className="text-buttery-grey font-body text-lg max-w-2xl mb-12">
              From residential rehabilitation to walk-in crisis support, The Buttery operates across the full continuum of care.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMS.map((program, i) => {
              const colors = PROGRAM_TYPE_COLORS[program.type] || { bg: 'bg-buttery-grey/10', text: 'text-buttery-grey' }
              const typeLabel = PROGRAM_TYPE_LABELS[program.type] || program.type
              return (
                <ScrollReveal key={program.name} delay={i * 60}>
                  <div className="bg-cream border border-buttery-grey/10 p-6 h-full flex flex-col">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <h3 className="font-heading text-lg text-buttery-black font-semibold leading-snug">
                        {program.name}
                      </h3>
                    </div>
                    <span className={`inline-block self-start text-[10px] font-body font-medium tracking-[0.1em] uppercase px-3 py-1 rounded-full ${colors.bg} ${colors.text} mb-4`}>
                      {typeLabel}
                    </span>
                    <p className="text-buttery-grey font-body text-sm leading-relaxed flex-1">
                      {program.description}
                    </p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Service Map */}
      <section className="bg-cream py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <ScrollReveal>
              <div>
                <p className="text-teal text-[11px] font-body font-medium tracking-[0.3em] uppercase mb-4">
                  Geographic Footprint
                </p>
                <h2 className="font-heading text-3xl md:text-4xl text-buttery-black font-bold mb-6">
                  Tweed Heads to Port Macquarie
                </h2>
                <p className="text-buttery-grey font-body text-base leading-relaxed mb-6">
                  The Buttery&apos;s service footprint spans over 500 kilometres of the NSW North Coast.
                  From the residential campus at Binna Burra in the Byron Shire hinterland, services radiate
                  north to Tweed Heads, south to Kempsey and Port Macquarie, and into the flood-affected
                  heartland of Lismore, Murwillumbah, and Mullumbimby.
                </p>
                <p className="text-buttery-grey font-body text-base leading-relaxed">
                  This is a region where the nearest capital city is three hours away. Without The Buttery,
                  many communities would have no local access to residential rehabilitation, crisis mental
                  health support, or trauma-informed care.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="bg-warm-white border border-buttery-grey/10 p-8">
                <p className="text-buttery-black font-body text-xs font-medium tracking-[0.15em] uppercase mb-6">
                  9 Service Locations
                </p>
                <div className="space-y-4">
                  {SERVICE_LOCATIONS.map((location, i) => (
                    <div key={location} className="flex items-center gap-4">
                      <span className="w-6 h-6 bg-teal/10 text-teal text-xs font-body font-medium flex items-center justify-center rounded-full flex-shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-buttery-black font-body text-sm">
                        {location}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Financial Transparency */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <ScrollReveal>
            <p className="text-teal text-[11px] font-body font-medium tracking-[0.3em] uppercase mb-4">
              Financial Transparency
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-buttery-black font-bold mb-6">
              Where the Money Goes
            </h2>
            <p className="text-buttery-grey font-body text-lg max-w-2xl mb-12">
              The Buttery operates a social enterprise cross-subsidy model. Revenue from The Buttery Private
              directly funds free and low-cost community programs.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            <ScrollReveal>
              <div className="bg-cream border border-buttery-grey/10 p-8">
                <p className="text-buttery-grey font-body text-xs font-medium tracking-[0.15em] uppercase mb-2">
                  Total Revenue
                </p>
                <p className="font-heading text-4xl md:text-5xl text-buttery-black font-bold">
                  $15.3M
                </p>
                <p className="text-buttery-grey font-body text-sm mt-3">
                  Government grants, fee-for-service, and social enterprise income
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="bg-cream border border-buttery-grey/10 p-8">
                <p className="text-buttery-grey font-body text-xs font-medium tracking-[0.15em] uppercase mb-2">
                  Total Expenses
                </p>
                <p className="font-heading text-4xl md:text-5xl text-buttery-black font-bold">
                  $13.8M
                </p>
                <p className="text-buttery-grey font-body text-sm mt-3">
                  Direct program delivery, staffing, facilities, and clinical services
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="bg-teal/5 border border-teal/20 p-8">
                <p className="text-teal font-body text-xs font-medium tracking-[0.15em] uppercase mb-2">
                  Cross-Subsidy Model
                </p>
                <p className="font-heading text-2xl md:text-3xl text-buttery-black font-bold leading-snug">
                  Social Enterprise
                </p>
                <p className="text-buttery-grey font-body text-sm mt-3">
                  The Buttery Private generates surplus that flows directly into funding free
                  community programs — a self-sustaining cycle of care.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Safe Haven — cinematic with flood imagery */}
      <section className="relative bg-[#4A6FA5] py-20 md:py-28 overflow-hidden">
        {/* Flood volunteers background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(/brand/hero-flood-volunteers.png)' }}
        />
        <div className="absolute inset-0 bg-[#4A6FA5]/80" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-8 md:px-20">
          <ScrollReveal>
            <p className="text-white/60 text-[11px] font-body font-medium tracking-[0.3em] uppercase mb-4">
              Flood Response 2022–2025
            </p>
            <h2 className="font-heading text-3xl md:text-5xl text-white font-bold italic mb-6 max-w-3xl">
              Safe Haven: When the Water Rose, So Did the Need
            </h2>
            <p className="text-white/70 font-body text-lg max-w-2xl mb-12 leading-relaxed">
              When catastrophic floods devastated the Northern Rivers in 2022, The Buttery was commissioned
              to operate Safe Haven crisis hubs — free, no-appointment, walk-in mental health support for
              communities in crisis.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
            {SAFE_HAVEN_STATS.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 100}>
                <div>
                  <p className="font-heading text-3xl md:text-4xl text-white font-bold">
                    {stat.value}
                  </p>
                  <p className="text-white/50 font-body text-sm mt-2">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={400}>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-8 max-w-2xl">
              <p className="text-white/60 font-body text-xs font-medium tracking-[0.15em] uppercase mb-3">
                Hub Locations
              </p>
              <p className="text-white font-body text-base leading-relaxed">
                Lismore &middot; Murwillumbah &middot; Mullumbimby
              </p>
              <p className="text-white/60 font-body text-sm mt-4 leading-relaxed">
                Staffed by mental health clinicians and peer workers trained in acute intervention,
                offering triage for suicidal distress, emotional regulation, and connections to
                flood recovery assistance.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Research */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <ScrollReveal>
            <p className="text-teal text-[11px] font-body font-medium tracking-[0.3em] uppercase mb-4">
              Research & Evidence
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-buttery-black font-bold mb-4">
              The Evidence Base
            </h2>
            <p className="text-buttery-grey font-body text-lg max-w-2xl mb-12">
              Five decades of outcomes tracked, studied, and published. The Buttery&apos;s model has been
              independently validated at every stage.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {RESEARCH_STUDIES.map((study, i) => (
              <ScrollReveal key={study.title} delay={i * 100}>
                <div className="bg-cream border border-buttery-grey/10 p-6">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-heading text-lg text-buttery-black font-semibold">
                      {study.title}
                    </h3>
                    <span className="text-teal font-body text-xs font-medium tracking-wider flex-shrink-0">
                      {study.period}
                    </span>
                  </div>
                  <p className="text-buttery-grey font-body text-sm leading-relaxed">
                    {study.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
