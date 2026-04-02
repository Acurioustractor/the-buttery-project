'use client'

import { useEffect, useState } from 'react'
import { Navigation } from '@/components/ui/Navigation'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Footer } from '@/components/sections/Footer'
import { supabase } from '@/lib/supabase'

const BUTTERY_ORG_ID = '94f4d7f1-9334-48db-953f-12b2c042309b'

interface Storyteller {
  display_name: string
  public_avatar_url: string | null
  bio: string | null
  role: string | null
}

const FALLBACK_STORYTELLERS: Storyteller[] = [
  {
    display_name: 'Annalise Mavay',
    role: 'Regional Manager',
    public_avatar_url:
      'https://yvnuayzslukamizrlhwb.supabase.co/storage/v1/object/public/avatars/storytellers/annalise-mavay.jpg',
    bio: 'People are good at heart. I\'ve never met a bad person. People are in institutions because of trauma, mental health, neurodiversity. It\'s the lack of support that has led to people being in these situations.',
  },
  {
    display_name: 'Frances Pidcock',
    role: 'Executive Director of Programs',
    public_avatar_url:
      'https://yvnuayzslukamizrlhwb.supabase.co/storage/v1/object/public/avatars/storytellers/frances-pidcock.jpg',
    bio: 'The first thing that shocked me was that you couldn\'t tell who was staff and who was a resident. The breadth of connection and relationship in the residential rehab just blew me away.',
  },
  {
    display_name: 'Paul Kelly',
    role: 'Songwriter',
    public_avatar_url:
      'https://yvnuayzslukamizrlhwb.supabase.co/storage/v1/object/public/avatars/storytellers/paul-kelly.jpg',
    bio: 'He went to the Buttery, stayed about a year. Then he wrote a letter, said I want to see you. She thought he sounded better, she sent him up the fare.',
  },
]

function truncate(text: string, max: number): string {
  if (text.length <= max) return text
  return text.slice(0, max).replace(/\s+\S*$/, '') + '...'
}

export default function VoicesPage() {
  const [storytellers, setStorytellers] = useState<Storyteller[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStorytellers() {
      try {
        const { data, error } = await supabase
          .from('storyteller_organizations')
          .select(`
            role,
            storyteller:storytellers (
              display_name,
              public_avatar_url,
              bio
            )
          `)
          .eq('organization_id', BUTTERY_ORG_ID)

        if (error || !data || data.length === 0) {
          setStorytellers(FALLBACK_STORYTELLERS)
          return
        }

        const mapped: Storyteller[] = data
          .filter((row: any) => row.storyteller)
          .map((row: any) => ({
            display_name: row.storyteller.display_name,
            public_avatar_url: row.storyteller.public_avatar_url,
            bio: row.storyteller.bio,
            role: row.role,
          }))

        setStorytellers(mapped.length > 0 ? mapped : FALLBACK_STORYTELLERS)
      } catch {
        setStorytellers(FALLBACK_STORYTELLERS)
      } finally {
        setLoading(false)
      }
    }

    fetchStorytellers()
  }, [])

  return (
    <main className="bg-parchment">
      <Navigation />

      {/* Cinematic Hero — community/people */}
      <section className="relative h-[60vh] min-h-[450px] flex flex-col justify-end overflow-hidden">
        {/* Background — community photo */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/brand/hero-community.jpg)' }}
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(10,10,9,0.92) 0%, rgba(10,10,9,0.75) 40%, rgba(10,10,9,0.45) 70%, rgba(10,10,9,0.25) 100%)',
          }}
        />
        {/* Bottom vignette */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to top, rgba(10,10,9,0.85) 0%, transparent 35%)',
        }} />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-8 md:px-20 pb-16 md:pb-24 pt-32">
          <div className="max-w-2xl">
            <p className="text-teal text-[10px] md:text-xs font-body tracking-[0.4em] uppercase mb-5">
              Voices
            </p>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-[100px] font-bold italic text-parchment leading-[1.05] tracking-tight mb-6">
              Every Story<br />Matters
            </h1>
            <p className="text-parchment/50 text-lg md:text-xl font-body font-light max-w-xl leading-relaxed">
              Staff, alumni, residents, and community — capturing the human
              experience of recovery, resilience, and renewal.
            </p>
          </div>
        </div>

        {/* Floating quote — right side */}
        <div className="hidden lg:block absolute right-16 bottom-24 z-10 max-w-xs">
          <p className="font-heading text-xl italic text-parchment/10 leading-relaxed text-right">
            &ldquo;You couldn&apos;t tell who was staff<br />and who was a resident&rdquo;
          </p>
        </div>
      </section>

      {/* Storyteller Grid */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <ScrollReveal>
            <div className="mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal mb-3">
                Meet the Storytellers
              </h2>
              <p className="text-buttery-grey text-base font-body font-light max-w-xl leading-relaxed">
                The people whose experiences shape the story of The Buttery — past, present, and future.
              </p>
            </div>
          </ScrollReveal>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[4/3] bg-charcoal/10 mb-4" />
                  <div className="h-5 bg-charcoal/10 w-2/3 mb-2" />
                  <div className="h-3 bg-charcoal/10 w-1/3 mb-4" />
                  <div className="h-3 bg-charcoal/10 w-full mb-2" />
                  <div className="h-3 bg-charcoal/10 w-4/5" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {storytellers.map((person, i) => (
                <ScrollReveal key={person.display_name} delay={i * 150}>
                  <div className="bg-warm-white group h-full">
                    {/* Photo */}
                    <div className="aspect-[4/3] overflow-hidden bg-charcoal/10">
                      {person.public_avatar_url ? (
                        <img
                          src={person.public_avatar_url}
                          alt={person.display_name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-charcoal">
                          <span className="font-heading text-4xl text-parchment/20">
                            {person.display_name.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>
                    {/* Info */}
                    <div className="p-6 md:p-8">
                      <h3 className="font-heading text-xl font-bold text-charcoal mb-1">
                        {person.display_name}
                      </h3>
                      {person.role && (
                        <p className="text-teal text-xs font-body tracking-[0.15em] uppercase mb-4">
                          {person.role}
                        </p>
                      )}
                      {person.bio && (
                        <p className="text-buttery-grey text-sm font-body font-light leading-relaxed">
                          {truncate(person.bio, 150)}
                        </p>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Descript Video Embed */}
      <section className="bg-buttery-black py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-teal text-xs font-body tracking-[0.25em] uppercase mb-4">
                Listen
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-parchment mb-4">
                Hear Their Words
              </h2>
              <p className="text-parchment/60 text-base font-body font-light max-w-xl mx-auto leading-relaxed">
                An interview captured through the Empathy Ledger platform — real voices, unscripted.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="max-w-4xl mx-auto">
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  src="https://share.descript.com/embed/U2na94opMMI"
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                  allowFullScreen
                  allow="clipboard-write"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Share Your Story CTA */}
      <section className="bg-parchment py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-8 md:px-20">
          <ScrollReveal>
            <div className="max-w-2xl mx-auto text-center">
              <p className="text-teal text-xs font-body tracking-[0.25em] uppercase mb-4">
                Get Involved
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal mb-6">
                Share Your Story
              </h2>
              <p className="text-buttery-grey text-base md:text-lg font-body font-light leading-relaxed mb-4">
                Whether you are a former resident, a staff member, a family member, or a
                community supporter — your story is part of The Buttery&apos;s story.
              </p>
              <p className="text-buttery-grey text-sm font-body font-light leading-relaxed mb-10">
                Stories are captured through the{' '}
                <span className="text-teal font-medium">Empathy Ledger</span> platform —
                a safe, consent-driven space where your voice is recorded, transcribed,
                and preserved with care.
              </p>
              <a
                href="mailto:hello@thebuttery.org.au?subject=I%20want%20to%20share%20my%20story"
                className="inline-block bg-teal text-parchment text-sm font-body tracking-[0.15em] uppercase px-10 py-4 hover:bg-teal-dark transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  )
}
