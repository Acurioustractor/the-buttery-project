'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { PODCAST_EPISODES } from '@/data/timeline'

export function PodcastSection() {
  return (
    <section className="bg-charcoal py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-8 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - intro */}
          <ScrollReveal>
            <div>
              <p className="text-teal text-xs font-body tracking-[0.25em] uppercase mb-3">
                Listen
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-parchment leading-tight mb-6">
                To Their Door
              </h2>
              <p className="text-parchment/60 text-base font-body font-light leading-relaxed mb-4">
                A six-part documentary podcast commissioned for The Buttery&apos;s
                50th anniversary — chronicling the real people and stories behind
                five decades of recovery.
              </p>
              <p className="text-parchment/40 text-sm font-body">
                Produced by Authentic You Media. Hosted by Dr. George Catsi and Mandy Nolan.
              </p>
            </div>
          </ScrollReveal>

          {/* Right - episode list */}
          <div>
            {PODCAST_EPISODES.map((ep, i) => (
              <ScrollReveal key={ep.ep} delay={i * 80}>
                <div className="group border-b border-parchment/10 py-5 flex items-center gap-6 hover:bg-parchment/5 transition-colors px-4 -mx-4 cursor-pointer">
                  <span className="text-teal font-heading text-2xl font-bold w-10 shrink-0">
                    {String(ep.ep).padStart(2, '0')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-parchment font-body text-sm font-medium group-hover:text-teal transition-colors">
                      {ep.title}
                    </h3>
                    <p className="text-parchment/40 text-xs font-body mt-1 truncate">
                      {ep.description}
                    </p>
                  </div>
                  <span className="text-parchment/30 text-xs shrink-0">▶</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
