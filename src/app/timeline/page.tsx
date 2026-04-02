'use client'

import { useState, useMemo } from 'react'
import { Navigation } from '@/components/ui/Navigation'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { TIMELINE_EVENTS, ERAS, type TimelineEvent } from '@/data/timeline'

type EraKey = keyof typeof ERAS

const ERA_KEYS: EraKey[] = ['industrial', 'counterculture', 'therapeutic', 'expansion', 'crisis', 'future']

const MEDIA_BADGES: Record<string, { label: string }> = {
  image: { label: 'Photo' },
  audio: { label: 'Audio' },
  video: { label: 'Video' },
  document: { label: 'Document' },
  song: { label: 'Song' },
}

function isPaulKellyEvent(event: TimelineEvent) {
  return event.year === 1987 && event.title.includes('Paul Kelly')
}

export default function TimelinePage() {
  const [activeEra, setActiveEra] = useState<EraKey | 'all'>('all')

  const filteredEvents = useMemo(() => {
    if (activeEra === 'all') return TIMELINE_EVENTS
    return TIMELINE_EVENTS.filter(e => e.era === activeEra)
  }, [activeEra])

  // Identify era transitions in the filtered list
  const eventsWithEraDividers = useMemo(() => {
    const result: ({ type: 'divider'; era: EraKey } | { type: 'event'; event: TimelineEvent; index: number })[] = []
    let lastEra: string | null = null

    filteredEvents.forEach((event, i) => {
      if (event.era !== lastEra) {
        result.push({ type: 'divider', era: event.era as EraKey })
        lastEra = event.era
      }
      result.push({ type: 'event', event, index: i })
    })

    return result
  }, [filteredEvents])

  return (
    <main className="bg-parchment min-h-screen">
      <Navigation />

      {/* Cinematic Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex flex-col justify-end overflow-hidden">
        {/* Background — Will Buttery / historical building */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/brand/hero-will-buttery.jpeg)' }}
        />
        {/* Aged paper texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.08] mix-blend-multiply"
          style={{ backgroundImage: 'url(/brand/texture-paper.png)', backgroundSize: '400px' }}
        />
        {/* Gradient overlay — heavy left, transparent right */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(10,10,9,0.95) 0%, rgba(10,10,9,0.8) 40%, rgba(10,10,9,0.5) 70%, rgba(10,10,9,0.3) 100%)',
          }}
        />
        {/* Bottom vignette */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to top, rgba(10,10,9,0.9) 0%, transparent 40%)',
        }} />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-8 md:px-20 pb-16 md:pb-24 pt-32">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-parchment/40 text-xs font-body tracking-wider uppercase hover:text-parchment/60 transition-colors mb-12"
          >
            ← Back to Home
          </a>

          <div className="max-w-2xl">
            <p className="text-teal text-[10px] md:text-xs font-body tracking-[0.4em] uppercase mb-5">
              1912 — Present
            </p>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-[100px] font-bold italic text-parchment leading-[1.05] tracking-tight mb-6">
              The Full<br />Story
            </h1>
            <p className="font-body text-parchment/50 text-lg md:text-xl max-w-xl leading-relaxed">
              From butter factory to beacon of recovery. Over a century of transformation,
              resilience, and the quiet work of saving lives.
            </p>
          </div>
        </div>

        {/* Floating year markers — right side */}
        <div className="hidden lg:flex absolute right-20 bottom-20 z-10 items-center gap-6">
          <span className="font-heading text-2xl text-parchment/15 italic">1912</span>
          <div className="w-24 h-px bg-gradient-to-r from-parchment/20 to-transparent" />
          <span className="font-heading text-2xl text-parchment/15 italic">Present</span>
        </div>
      </section>

      {/* Era Filter Tabs */}
      <section className="sticky top-0 z-40 bg-parchment/95 backdrop-blur-md border-b border-buttery-black/10 shadow-sm">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <div className="flex items-center gap-1 overflow-x-auto py-4 scrollbar-hide">
            <button
              onClick={() => setActiveEra('all')}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-body tracking-wide uppercase transition-all duration-300 ${
                activeEra === 'all'
                  ? 'bg-buttery-black text-parchment'
                  : 'text-buttery-grey hover:bg-buttery-black/5'
              }`}
            >
              All Eras
            </button>
            {ERA_KEYS.map(key => (
              <button
                key={key}
                onClick={() => setActiveEra(key)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-body tracking-wide uppercase transition-all duration-300 ${
                  activeEra === key
                    ? 'text-white'
                    : 'text-buttery-grey hover:bg-buttery-black/5'
                }`}
                style={activeEra === key ? { backgroundColor: ERAS[key].color } : {}}
              >
                {ERAS[key].label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-8 md:px-20 relative">
          {/* Center line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-buttery-black/10 -translate-x-1/2" />

          {eventsWithEraDividers.map((item, i) => {
            if (item.type === 'divider') {
              const era = ERAS[item.era]
              return (
                <ScrollReveal key={`divider-${item.era}`}>
                  <div className="relative py-12 md:py-16">
                    {/* Divider line */}
                    <div className="absolute left-0 right-0 top-1/2 h-px" style={{ backgroundColor: era.color, opacity: 0.3 }} />

                    {/* Era badge */}
                    <div className="relative flex justify-center">
                      <div
                        className="px-8 py-4 rounded-sm text-center"
                        style={{ backgroundColor: era.color }}
                      >
                        <span className="block font-heading text-xl md:text-2xl text-white tracking-wide">
                          {era.label}
                        </span>
                        <span className="block font-body text-xs text-white/70 tracking-widest uppercase mt-1">
                          {era.years}
                        </span>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              )
            }

            const { event, index } = item
            const isLeft = index % 2 === 0
            const paulKelly = isPaulKellyEvent(event)
            const eraData = ERAS[event.era as EraKey]

            return (
              <ScrollReveal key={`${event.year}-${event.title}`} delay={50}>
                <div className={`relative flex flex-col md:flex-row items-start gap-8 mb-12 md:mb-16 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}>
                  {/* Timeline dot on center line */}
                  <div className="hidden md:block absolute left-1/2 top-6 -translate-x-1/2 z-10">
                    <div
                      className={`rounded-full border-4 border-parchment ${paulKelly ? 'w-6 h-6' : 'w-4 h-4'}`}
                      style={{ backgroundColor: eraData.color }}
                    />
                  </div>

                  {/* Spacer for the opposite side */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Event card */}
                  <div className={`w-full md:w-1/2 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div
                      className={`relative bg-white rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden ${
                        paulKelly ? 'outline outline-2 outline-offset-4' : ''
                      }`}
                      style={paulKelly ? { outlineColor: eraData.color } : {}}
                    >
                      {/* Top color accent bar */}
                      <div className="h-1" style={{ backgroundColor: eraData.color }} />

                      <div className={`p-6 ${paulKelly ? 'md:p-10' : 'md:p-8'}`}>
                        {/* Year + media badge row */}
                        <div className="flex items-start justify-between mb-3">
                          <span
                            className={`font-heading font-bold tracking-tight leading-none ${
                              paulKelly ? 'text-5xl md:text-6xl' : 'text-3xl md:text-4xl'
                            }`}
                            style={{ color: eraData.color }}
                          >
                            {event.year}
                          </span>

                          {event.media && (
                            <span
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-body tracking-wide text-white"
                              style={{ backgroundColor: eraData.color }}
                            >
                              <span></span>
                              {MEDIA_BADGES[event.media.type]?.label}
                            </span>
                          )}
                        </div>

                        {/* Title */}
                        <h3 className={`font-heading font-bold text-buttery-black leading-snug mb-3 ${
                          paulKelly ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'
                        }`}>
                          {event.title}
                        </h3>

                        {/* Description */}
                        <p className={`font-body text-buttery-grey leading-relaxed ${
                          paulKelly ? 'text-base' : 'text-sm'
                        }`}>
                          {event.description}
                        </p>

                        {/* Quote */}
                        {event.quote && (
                          <blockquote
                            className={`mt-5 border-l-3 pl-5 ${
                              paulKelly
                                ? 'py-4 bg-buttery-black/[0.03] rounded-r-sm -mx-2 px-6'
                                : ''
                            }`}
                            style={{ borderLeftColor: eraData.color }}
                          >
                            <p className={`font-heading italic text-buttery-black/80 leading-relaxed ${
                              paulKelly ? 'text-lg md:text-xl' : 'text-sm'
                            }`}>
                              &ldquo;{event.quote.text}&rdquo;
                            </p>
                            <cite className="block mt-2 font-body text-xs text-buttery-grey not-italic tracking-wide">
                              &mdash; {event.quote.attribution}
                            </cite>
                          </blockquote>
                        )}

                        {/* Detail (expandable note) */}
                        {event.detail && !paulKelly && (
                          <p className="mt-4 font-body text-xs text-buttery-grey/70 leading-relaxed border-t border-buttery-black/5 pt-4">
                            {event.detail}
                          </p>
                        )}

                        {/* Paul Kelly extra detail */}
                        {paulKelly && event.detail && (
                          <p className="mt-5 font-body text-sm text-buttery-grey leading-relaxed">
                            {event.detail}
                          </p>
                        )}

                        {/* Media caption */}
                        {event.media?.caption && (
                          <div className="mt-4 flex items-center gap-2 text-xs font-body text-buttery-grey/60">
                            <span></span>
                            <span>{event.media.caption}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </section>

      {/* Footer CTA — cinematic with texture */}
      <section className="relative bg-buttery-black py-24 md:py-32 overflow-hidden">
        {/* Paper texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'url(/brand/texture-paper.png)', backgroundSize: '400px' }}
        />
        {/* Warm glow */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 50% 80%, rgba(0,146,185,0.06) 0%, transparent 60%)',
        }} />

        <div className="relative z-10 max-w-[1440px] mx-auto px-8 md:px-20 text-center">
          <p className="font-heading text-lg italic text-parchment/20 mb-8">
            &ldquo;He came to her door&rdquo;
          </p>
          <h2 className="font-heading text-3xl md:text-5xl italic text-parchment mb-4">
            The story continues.
          </h2>
          <p className="font-body text-parchment/40 text-lg mb-10 max-w-xl mx-auto">
            Over 50 years of saving lives. Help write the next chapter.
          </p>
          <a
            href="/next-chapter"
            className="inline-block border border-parchment/30 text-parchment text-[11px] font-body tracking-[0.2em] uppercase px-10 py-4 hover:bg-parchment/10 transition-all duration-300"
          >
            Join the Build
          </a>
        </div>
      </section>
    </main>
  )
}
