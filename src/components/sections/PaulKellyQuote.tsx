'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'

export function PaulKellyQuote() {
  return (
    <section className="bg-parchment py-32 md:py-44">
      <div className="max-w-[1000px] mx-auto px-8 text-center">
        <ScrollReveal>
          <blockquote className="font-heading text-4xl md:text-6xl lg:text-7xl font-normal italic text-charcoal leading-[1.15] mb-8">
            &ldquo;He went to the Buttery,<br />
            stayed about a year&rdquo;
          </blockquote>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <div className="w-16 h-0.5 bg-teal mx-auto mb-6" />
          <p className="text-buttery-grey text-sm font-body tracking-[0.2em] uppercase">
            — Paul Kelly, &ldquo;To Her Door&rdquo;, 1987
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
