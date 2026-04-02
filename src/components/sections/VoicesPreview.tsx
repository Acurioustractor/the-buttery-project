'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'

const VOICES = [
  {
    name: 'Annalise Mavay',
    role: 'Regional Manager',
    image: 'https://yvnuayzslukamizrlhwb.supabase.co/storage/v1/object/public/avatars/storytellers/annalise-mavay.jpg',
    quote: 'People are good at heart. I\'ve never met a bad person. People are in institutions because of trauma, mental health, neurodiversity. It\'s the lack of support that has led to people being in these situations.',
  },
  {
    name: 'Frances Pidcock',
    role: 'Executive Director of Programs',
    image: 'https://yvnuayzslukamizrlhwb.supabase.co/storage/v1/object/public/avatars/storytellers/frances-pidcock.jpg',
    quote: 'The first thing that shocked me was that you couldn\'t tell who was staff and who was a resident. The breadth of connection and relationship in the residential rehab — just blew me away.',
  },
  {
    name: 'Paul Kelly',
    role: 'Songwriter',
    image: 'https://yvnuayzslukamizrlhwb.supabase.co/storage/v1/object/public/avatars/storytellers/paul-kelly.jpg',
    quote: 'He went to the Buttery, stayed about a year. Then he wrote a letter, said I want to see you. She thought he sounded better, she sent him up the fare.',
  },
]

export function VoicesPreview() {
  return (
    <section id="voices" className="bg-parchment py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-8 md:px-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <ScrollReveal>
            <p className="text-teal text-xs font-body tracking-[0.25em] uppercase mb-3">
              Voices
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal leading-tight">
              The People Behind<br />the Recovery
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="text-buttery-grey text-base font-body font-light text-right max-w-sm leading-relaxed mt-4 md:mt-0">
              Stories from staff, alumni, and community —<br />
              powered by Empathy Ledger.
            </p>
          </ScrollReveal>
        </div>

        {/* Voice cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VOICES.map((voice, i) => (
            <ScrollReveal key={voice.name} delay={i * 150}>
              <div className="bg-warm-white group h-full">
                {/* Photo */}
                <div className="aspect-[4/3] overflow-hidden bg-charcoal/10">
                  {voice.image ? (
                    <img
                      src={voice.image}
                      alt={voice.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-charcoal">
                      <p className="font-body text-xs text-parchment/20 tracking-[0.3em] uppercase">No Photo</p>
                    </div>
                  )}
                </div>
                {/* Info */}
                <div className="p-6 md:p-8">
                  <h3 className="font-heading text-xl font-bold text-charcoal mb-1">
                    {voice.name}
                  </h3>
                  <p className="text-teal text-xs font-body tracking-[0.15em] uppercase mb-4">
                    {voice.role}
                  </p>
                  <blockquote className="text-buttery-grey text-sm font-body font-light italic leading-relaxed">
                    &ldquo;{voice.quote}&rdquo;
                  </blockquote>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={400}>
          <div className="text-center mt-16">
            <a
              href="/voices"
              className="inline-block border border-charcoal/20 text-charcoal text-sm font-body tracking-[0.15em] uppercase px-10 py-4 hover:bg-charcoal/5 transition-colors"
            >
              Hear More Voices →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
