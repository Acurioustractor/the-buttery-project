'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'

export function NextChapter() {
  return (
    <section id="the-next-chapter" className="bg-buttery-black py-32 md:py-44">
      <div className="max-w-[1000px] mx-auto px-8 text-center">
        <ScrollReveal>
          <p className="text-teal text-xs font-body tracking-[0.25em] uppercase mb-6">
            The Next Chapter
          </p>
        </ScrollReveal>
        <ScrollReveal delay={150}>
          <h2 className="font-heading text-5xl md:text-7xl lg:text-[96px] font-bold text-parchment leading-[0.95] tracking-tight mb-10">
            BUILDING THE<br />
            FUTURE OF<br />
            RECOVERY
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={300}>
          <p className="text-parchment/60 text-lg font-body font-light max-w-2xl mx-auto leading-relaxed mb-12">
            A multi-million dollar vision to transform the Binna Burra site into
            a world-class therapeutic campus — honouring 50 years of recovery
            while building for the next 50.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={450}>
          <a
            href="#join"
            id="join"
            className="inline-block bg-teal text-parchment text-sm font-body tracking-[0.15em] uppercase px-12 py-4 hover:bg-teal-dark transition-colors"
          >
            Join the Build →
          </a>
        </ScrollReveal>
      </div>
    </section>
  )
}
