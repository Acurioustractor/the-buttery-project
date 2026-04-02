'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { TIMELINE_EVENTS, ERAS } from '@/data/timeline'

const PREVIEW_EVENTS = TIMELINE_EVENTS.filter(e =>
  [1912, 1973, 1987, 2017, 2022, 2026].includes(e.year) &&
  e.type === 'milestone' || e.type === 'cultural'
).slice(0, 6)

export function TimelinePreview() {
  return (
    <section className="bg-buttery-black py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-8 md:px-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <ScrollReveal>
            <p className="text-teal text-xs font-body tracking-[0.25em] uppercase mb-3">
              The Timeline
            </p>
            <h2 className="font-heading text-5xl md:text-7xl font-bold text-parchment tracking-tight">
              1912 — 2026
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="text-parchment/60 text-base font-body font-light text-right max-w-sm leading-relaxed mt-4 md:mt-0">
              From dairy factory to therapeutic community.<br />
              A century of transformation on one piece of land.
            </p>
          </ScrollReveal>
        </div>

        {/* Era cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PREVIEW_EVENTS.map((event, i) => {
            const era = ERAS[event.era]
            return (
              <ScrollReveal key={`${event.year}-${event.title}`} delay={i * 100}>
                <a
                  href={`/timeline#year-${event.year}`}
                  className="group block bg-charcoal p-8 h-full hover:bg-charcoal/80 transition-colors"
                >
                  <p
                    className="font-heading text-5xl font-bold mb-4"
                    style={{ color: era.color }}
                  >
                    {event.year}
                  </p>
                  <h3 className="font-body text-base font-medium text-parchment mb-3 group-hover:text-teal transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-parchment/50 text-sm font-body font-light leading-relaxed">
                    {event.description.slice(0, 140)}...
                  </p>
                  <p className="text-xs text-parchment/30 font-body tracking-wider uppercase mt-4">
                    {era.label} →
                  </p>
                </a>
              </ScrollReveal>
            )
          })}
        </div>

        {/* CTA */}
        <ScrollReveal delay={400}>
          <div className="text-center mt-16">
            <a
              href="/timeline"
              className="inline-block border border-parchment/20 text-parchment text-sm font-body tracking-[0.15em] uppercase px-10 py-4 hover:bg-parchment/10 transition-colors"
            >
              Explore the Full Timeline →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
