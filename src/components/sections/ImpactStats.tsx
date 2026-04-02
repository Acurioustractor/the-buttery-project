'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'

const STATS = [
  { number: '10,000+', label: 'Residential Participants', detail: 'Over 50 years' },
  { number: '20,000+', label: 'Community Outreach', detail: 'Individuals supported' },
  { number: '18,500', label: 'Crisis Counselling Hours', detail: 'Safe Haven network' },
  { number: '76%', label: 'TC Completion Rate', detail: 'Residential program' },
]

export function ImpactStats() {
  return (
    <section id="impact" className="bg-teal py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-8 md:px-20">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-parchment/60 text-xs font-body tracking-[0.25em] uppercase mb-3">
              The Impact
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-parchment">
              50 Years of Lives Changed
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
          {STATS.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 150}>
              <div className="text-center px-4">
                <p className="font-heading text-4xl md:text-6xl font-bold text-parchment mb-2">
                  {stat.number}
                </p>
                <p className="text-parchment/80 text-sm font-body font-medium mb-1">
                  {stat.label}
                </p>
                <p className="text-parchment/50 text-xs font-body">
                  {stat.detail}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={600}>
          <div className="text-center mt-16">
            <p className="text-parchment/60 text-sm font-body font-light max-w-2xl mx-auto leading-relaxed">
              In the 2025 operational year alone, The Buttery welcomed 10,009 participants —
              149 in residential rehabilitation and 9,860 across community and outreach programs —
              delivered by a workforce where 50% possess lived experience.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
